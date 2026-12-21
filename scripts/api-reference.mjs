#!/usr/bin/env node
/**
 * Generates the API reference from the Gizmo Server OpenAPI specs.
 *
 * What it does:
 *  - downloads openapi/v2.json and openapi/v3.json from a Gizmo Server
 *    (the same files the Scalar page at /doc uses);
 *  - splits each spec into topic groups (see GROUPS) and writes one
 *    self-contained spec per group and language: docs/assets/openapi/<version>/<group>.json
 *    for English pages and docs/assets/openapi/ru/<version>/<group>.json for Russian ones:
 *    only the operations of that group plus the schemas they reference;
 *    the real `servers` block is replaced with a placeholder address in the
 *    language of the pages, so no server address gets published;
 *    the security schemes are removed too, so the viewer shows no Authorize
 *    button (there is no public server to send requests to); the leading "v"
 *    is cut from info.version, because the viewer adds its own "v";
 *  - creates the reference pages in docs/for-developers/api-reference/<version>/
 *    and docs/ru/for-developers/api-reference/<version>/ with a Gramax
 *    <openapi> block. Existing pages are NOT overwritten, so text edited in
 *    Gramax is kept; only the JSON files are always refreshed.
 *
 * Every operation tag must be mapped to a group. If a new tag appears in a
 * new server version, the script stops and prints it: add it to GROUPS.
 *
 * Usage:
 *   node scripts/api-reference.mjs <server base URL>      e.g. http://192.168.1.10:8083
 *   node scripts/api-reference.mjs --file v3=./v3.json --file v2=./v2.json
 *   add --dry-run to only print the statistics.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = path.join(ROOT, "docs");
const VERSIONS = ["v3", "v2"];

// Paths starting with /api/user/ are the user (guest) API and always go to the "user-api" group.
const USER_API_PREFIX = "/api/user/";

const GROUPS = [
	{
		slug: "auth",
		ru: "Авторизация и безопасность",
		en: "Authentication and security",
		ruText: "получение и обновление токенов, API-ключи, авторизация устройств, профили безопасности, восстановление доступа и верификация",
		enText: "getting and refreshing tokens, API keys, device authorization, security profiles, access recovery and verification",
		tags: ["Auth", "Tokens", "ApiKeys", "DeviceAuth", "SecurityProfiles", "Recoveries", "Recovery", "Registrations", "Validations", "Verifications", "VerificationCodes", "VerificationComplete", "VerificationMethods"],
	},
	{
		slug: "users",
		ru: "Гости",
		en: "Users",
		ruText: "учётные записи гостей, группы, гостевые входы, сессии, пользовательские соглашения, права, блокировки, возрастные ограничения, атрибуты, документы и профили тарификации",
		enText: "user accounts, user groups, guests, sessions, user agreements, permissions, bans, age restrictions, attributes, documents and billing profiles",
		tags: ["Users", "UserGroups", "UserGuests", "UserSessions", "UserAgreements", "PendingUserAgreements", "UserPermissionSets", "BanLogs", "BanReasons", "AgeRestrictions", "Attributes", "Documents", "DocumentTypes", "BillingProfiles"],
	},
	{
		slug: "operators",
		ru: "Операторы, смены и кассы",
		en: "Operators, shifts and registers",
		ruText: "учётные записи операторов, смены, пересчёт кассы, кассы и кассовые операции",
		enText: "operator accounts, shifts, shift counts, registers and register transactions",
		tags: ["Operators", "Shifts", "Shift", "ShiftCounts", "ShiftCount", "Registers", "RegisterTransactions"],
	},
	{
		slug: "hosts",
		ru: "Компьютеры и устройства",
		en: "Hosts and devices",
		ruText: "компьютеры и хосты, их группы, значки и схема зала, устройства, Gizmo Companion, удалённое управление, сессии, настройки и задачи клиента, вызовы оператора и очередь ожидания",
		enText: "hosts and host computers, host groups, icons and layout, devices, Gizmo Companion, remote control, sessions, client options and tasks, assistance requests and waiting lines",
		tags: ["Hosts", "HostComputers", "HostGroups", "HostIcons", "HostLayoutGroups", "Devices", "Companions", "Companion", "RemoteControl", "Sessions", "ClientOptions", "ClientTasks", "Tasks", "AssistanceRequests", "AssistanceRequest", "AssistanceRequestTypes", "AssistanceRequestType", "WaitingLines"],
	},
	{
		slug: "applications",
		ru: "Приложения",
		en: "Applications",
		ruText: "приложения и их категории, издатели, исполняемые файлы, группы, лицензии, ссылки, личные файлы, статистика, задачи и развёртывание, библиотека плагинов и скины",
		enText: "applications and categories, enterprises, executables, groups, licenses, links, personal files, statistics, tasks and deployments, plugin library and skins",
		tags: ["Applications", "ApplicationCategories", "ApplicationDeployments", "ApplicationEnterprises", "ApplicationExecutables", "ApplicationGroups", "ApplicationLicenses", "ApplicationLinks", "ApplicationPersonalFiles", "ApplicationStats", "ApplicationTasks", "PluginLibrary", "Skins"],
	},
	{
		slug: "products",
		ru: "Товары и склад",
		en: "Products and stock",
		ruText: "товары и их группы, товары времени, остатки, склады, инвентаризация, оборудование клуба и налоги",
		enText: "products and product groups, time products, stock, stock counts and transactions, inventories, assets and taxes",
		tags: ["Products", "ProductGroups", "ProductStocks", "ProductsStock", "TimeProducts", "Stocks", "StockCounts", "StockTransactions", "Inventories", "InventoryAdjustmentReasons", "Assets", "AssetTypes", "AssetTransactions", "Taxes"],
	},
	{
		slug: "sales",
		ru: "Продажи и оплаты",
		en: "Sales and payments",
		ruText: "корзины, заказы, счета, оплаты и способы оплаты, депозиты, бонусные баллы, чеки и фискализация, скидки, акции, быстрые продажи и пресеты, денежные единицы",
		enText: "carts, orders, invoices, payments and payment methods, deposits, points, receipts and fiscalization, discounts, promotions, sale presets and monetary units",
		tags: ["Carts", "ProductOrders", "Orders", "Invoices", "InvoicePayments", "Payments", "PaymentIntents", "PaymentIntent", "PaymentMethods", "PaymentProviders", "DepositPayments", "DepositTransactions", "PointsTransactions", "Receipts", "Fiscalizations", "Discounts", "DiscountGroups", "Promotions", "SalePresets", "PresetReservationTime", "PresetTimeSale", "PresetTimeSaleMoney", "PresetTopUp", "MonetaryUnits"],
	},
	{
		slug: "reservations",
		ru: "Бронирования",
		en: "Reservations",
		ruText: "бронирования компьютеров и расписания",
		enText: "host reservations and schedules",
		tags: ["Reservations", "Schedules"],
	},
	{
		slug: "achievements",
		ru: "Достижения",
		en: "Achievements",
		ruText: "достижения, челленджи, награды и лестница уровней",
		enText: "achievements, challenges, rewards and the achievement ladder",
		tags: ["Achievements", "AchievementChallenges", "AchievementRewards", "AchievementLadder"],
	},
	{
		slug: "reports",
		ru: "Отчёты и журналы",
		en: "Reports and logs",
		ruText: "отчёты, модули и пресеты отчётов, журналы, события и центр действий",
		enText: "reports, report modules and presets, logs, events and the action center",
		tags: ["Reports", "ReportModules", "ReportPresets", "Logs", "Log", "Events", "ActionCenter"],
	},
	{
		slug: "settings",
		ru: "Настройки и система",
		en: "Settings and system",
		ruText: "настройки сервера и магазина, филиалы, экземпляр сервера, системные функции, интеграции, сопоставления, переменные, SMS-провайдеры, файлы и изображения, новости, ленты и уведомления",
		enText: "server and store options, branches, server instance, system functions, integrations, mappings, variables, SMS providers, files and images, news, feeds and notifications",
		tags: ["Options", "PublicOptions", "StoreOptions", "Branches", "Instance", "System", "Integrations", "Mappings", "Variables", "SmsProviders", "Files", "FileImages", "News", "Feeds", "Notifications"],
	},
	{
		slug: "user-api",
		ru: "API гостя",
		en: "User API",
		ruText: "эндпоинты с адресами `/api/user/...`, которые вызываются от имени гостя: вход гостя, профиль, баланс, корзина, бронирования, достижения и другие",
		enText: "endpoints under `/api/user/...` that are called on behalf of a user: user sign-in, profile, balance, cart, reservations, achievements and more",
		tags: [],
	},
];

const METHODS = ["get", "put", "post", "delete", "patch", "options", "head", "trace"];

function parseArgs(argv) {
	const args = { files: {}, dryRun: false, base: null };
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--dry-run") args.dryRun = true;
		else if (a === "--file") {
			const [ver, file] = argv[++i].split("=");
			args.files[ver] = file;
		} else args.base = a.replace(/\/+$/, "");
	}
	return args;
}

async function loadSpec(args, ver) {
	if (args.files[ver]) return JSON.parse(fs.readFileSync(args.files[ver], "utf8"));
	if (!args.base) throw new Error("Pass the server base URL or --file " + ver + "=<path>");
	const url = `${args.base}/openapi/${ver}.json`;
	const res = await fetch(url);
	if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
	return res.json();
}

function groupOf(p, op, tagToGroup) {
	if (p.startsWith(USER_API_PREFIX)) return "user-api";
	const tag = (op.tags || [])[0];
	return tagToGroup.get(tag);
}

// Collects every component referenced (directly or transitively) from `node`.
function collectRefs(spec, node, need) {
	const stack = [node];
	while (stack.length) {
		const v = stack.pop();
		if (Array.isArray(v)) {
			stack.push(...v);
			continue;
		}
		if (!v || typeof v !== "object") continue;
		if (typeof v.$ref === "string" && v.$ref.startsWith("#/components/")) {
			const [, , kind, name] = v.$ref.split("/");
			const key = kind + "/" + name;
			if (!need.has(key)) {
				need.add(key);
				const target = spec.components?.[kind]?.[name];
				if (target) stack.push(target);
			}
		}
		for (const child of Object.values(v)) if (child && typeof child === "object") stack.push(child);
	}
}

// The viewer always shows a server field ("relative" when the spec has no
// servers), so each spec gets a placeholder in the language of its pages.
const SERVER_PLACEHOLDER = {
	en: { url: "http://<server-address>", description: "Address of your Gizmo Server" },
	ru: { url: "http://<адрес-сервера>", description: "Адрес вашего Gizmo Server" },
};

// English pages use assets/openapi/<version>/, Russian pages assets/openapi/ru/<version>/.
const jsonDirFor = (lang, ver) => path.join(DOCS, "assets", "openapi", ...(lang === "ru" ? ["ru"] : []), ver);

function buildSubset(spec, ver, group, paths, lang) {
	const need = new Set();
	collectRefs(spec, paths, need);
	const components = {};
	for (const key of [...need].sort()) {
		const [kind, name] = key.split("/");
		components[kind] ??= {};
		components[kind][name] = spec.components[kind][name];
	}
	const usedTags = new Set();
	for (const item of Object.values(paths)) for (const op of Object.values(item)) (op.tags || []).forEach((t) => usedTags.add(t));
	const out = {
		openapi: spec.openapi,
		info: {
			...spec.info,
			title: `${spec.info?.title ?? "Gizmo API"} ${ver}: ${lang === "ru" ? group.ru : group.en}`,
			...(spec.info?.version ? { version: String(spec.info.version).replace(/^v/i, "") } : {}),
		},
		servers: [SERVER_PLACEHOLDER[lang]],
	};
	if (spec.tags) out.tags = spec.tags.filter((t) => usedTags.has(t.name));
	out.paths = paths;
	out.components = components;
	return out;
}

// The topic descriptions in GROUPS are written for v3; for other versions the
// intro lists only the endpoint groups (tags) that are really in the spec.
function pageText(lang, ver, group, order, tags, jsonRel) {
	const title = lang === "ru" ? group.ru : group.en;
	const tagList = tags.map((t) => "`" + t + "`").join(", ");
	let intro;
	if (lang === "ru") {
		intro = ver === "v3" ? `Эндпоинты Gizmo API ${ver}: ${group.ruText}.\n\n` : "";
		intro += `Группы эндпоинтов: ${tagList}.`;
	} else {
		intro = ver === "v3" ? `Gizmo API ${ver} endpoints: ${group.enText}.\n\n` : "";
		intro += `Endpoint groups: ${tagList}.`;
	}
	return `---\ntitle: ${title}\norder: ${order}\n---\n\n${intro}\n\n<openapi src="${jsonRel}"/>\n`;
}

function indexText(lang, ver, spec) {
	const title = lang === "ru" ? `Gizmo API ${ver}` : `Gizmo API ${ver}`;
	const order = ver === "v3" ? 1 : 2;
	const body =
		lang === "ru"
			? ver === "v3"
				? "Справочник по текущей версии API. Адреса эндпоинтов оператора начинаются с `/api/v3/`, эндпоинтов гостя -- с `/api/user/v3/`."
				: "Справочник по предыдущей версии API. Адреса эндпоинтов оператора начинаются с `/api/v2/`, эндпоинтов гостя -- с `/api/user/`."
			: ver === "v3"
				? "Reference for the current API version. Operator endpoint paths start with `/api/v3/`, user endpoint paths start with `/api/user/v3/`."
				: "Reference for the previous API version. Operator endpoint paths start with `/api/v2/`, user endpoint paths start with `/api/user/`.";
	return `---\ntitle: ${title}\norder: ${order}\n---\n\n${body}\n\n<view defs="hierarchy=none" display="List"/>\n`;
}

function sectionIndexText(lang) {
	return lang === "ru"
		? `---\ntitle: Справочник API\norder: 1.5\n---\n\nСправочник собран из спецификации OpenAPI, которую публикует Gizmo Server. Описания эндпоинтов и моделей -- на английском, как в исходной спецификации. Справочник разделён по версиям API и по темам.\n\n<view defs="hierarchy=none" display="List"/>\n`
		: `---\ntitle: API Reference\norder: 1.5\n---\n\nThe reference is built from the OpenAPI specification published by Gizmo Server. It is split by API version and by topic.\n\n<view defs="hierarchy=none" display="List"/>\n`;
}

function writeIfMissing(file, text, dryRun, created) {
	const rel = path.relative(ROOT, file);
	if (fs.existsSync(file) || created.includes(rel)) return;
	created.push(rel);
	if (dryRun) return;
	fs.mkdirSync(path.dirname(file), { recursive: true });
	fs.writeFileSync(file, text);
}

async function main() {
	const args = parseArgs(process.argv.slice(2));
	const tagToGroup = new Map();
	for (const g of GROUPS) for (const t of g.tags) tagToGroup.set(t, g.slug);

	const created = [];
	for (const lang of ["en", "ru"]) {
		const secDir = path.join(DOCS, lang === "ru" ? "ru" : "", "for-developers", "api-reference");
		writeIfMissing(path.join(secDir, "_index.md"), sectionIndexText(lang), args.dryRun, created);
	}

	for (const ver of VERSIONS) {
		const spec = await loadSpec(args, ver);
		const byGroup = new Map(GROUPS.map((g) => [g.slug, {}]));
		const unmapped = new Set();
		for (const [p, item] of Object.entries(spec.paths || {})) {
			for (const [m, op] of Object.entries(item)) {
				if (!METHODS.includes(m)) continue;
				const g = groupOf(p, op, tagToGroup);
				if (!g) {
					unmapped.add((op.tags || ["(no tag)"])[0]);
					continue;
				}
				const target = byGroup.get(g);
				target[p] ??= {};
				// keep path-level parameters, if any
				if (item.parameters && !target[p].parameters) target[p].parameters = item.parameters;
				target[p][m] = op;
			}
		}
		if (unmapped.size) {
			throw new Error(`${ver}: tags without a group: ${[...unmapped].join(", ")}. Add them to GROUPS.`);
		}

		if (!args.dryRun) for (const lang of ["en", "ru"]) fs.mkdirSync(jsonDirFor(lang, ver), { recursive: true });
		console.log(`\n${ver} (${spec.info?.version ?? "?"})`);

		let order = 1;
		for (const g of GROUPS) {
			const paths = byGroup.get(g.slug);
			const opCount = Object.values(paths).reduce((n, item) => n + Object.keys(item).filter((k) => METHODS.includes(k)).length, 0);
			if (!opCount) continue;
			const tags = [];
			for (const item of Object.values(paths))
				for (const [m, op] of Object.entries(item)) if (METHODS.includes(m)) for (const t of op.tags || []) if (!tags.includes(t)) tags.push(t);

			for (const lang of ["en", "ru"]) {
				const json = JSON.stringify(buildSubset(spec, ver, g, paths, lang));
				const jsonFile = path.join(jsonDirFor(lang, ver), `${g.slug}.json`);
				if (lang === "en") console.log(`  ${g.slug.padEnd(14)} ${String(opCount).padStart(4)} operations  ${(json.length / 1024).toFixed(0).padStart(5)} KB`);
				if (!args.dryRun) fs.writeFileSync(jsonFile, json);

				const verDir = path.join(DOCS, lang === "ru" ? "ru" : "", "for-developers", "api-reference", ver);
				writeIfMissing(path.join(verDir, "_index.md"), indexText(lang, ver, spec), args.dryRun, created);
				const rel = path
					.relative(verDir, jsonFile)
					.split(path.sep)
					.join("/");
				writeIfMissing(path.join(verDir, `${g.slug}.md`), pageText(lang, ver, g, order, tags, "./" + rel), args.dryRun, created);
			}
			order++;
		}
	}
	if (created.length) console.log(`\nCreated pages:\n  ${created.join("\n  ")}`);
	else console.log("\nNo new pages; JSON files refreshed.");
}

main().catch((e) => {
	console.error(e.message);
	process.exit(1);
});
