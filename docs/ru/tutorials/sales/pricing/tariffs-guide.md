---
title: Тарификация
order: 1
---

<html>

<style>
  html, body { margin: 0; padding: 0; background: #1a1e33; font-family: 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif; }
  @media (prefers-color-scheme: light) { html, body { background: #ffffff; } }
  * { box-sizing: border-box; }
  .gx-card { position: relative; width: 100%; border-radius: 18px; overflow: hidden; background: #232a4a; background-image: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%); border: none; box-shadow: 0 1px 0 0 rgba(255, 255, 255, 0.04) inset; padding: 26px 32px 28px; font-family: 'Segoe UI', system-ui, -apple-system, Roboto, Arial, sans-serif; }
  .gx-card .gx-glow { position: absolute; inset: -30px -44px auto -60px; height: 200px; background: radial-gradient(45% 100% at 8% 0%, rgba(82, 110, 211, 0.28) 0%, rgba(82, 110, 211, 0) 72%); filter: blur(2px); pointer-events: none; }
  .gx-card .gx-card-content { position: relative; }
  .gx-card .gx-kicker { display: flex; align-items: center; gap: 8px; margin: 0 0 14px 0; color: #7c93e8; font-size: 12px; line-height: 1.3; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
  .gx-card .gx-kicker svg { flex: none; width: 15px; height: 15px; }
  .gx-card .gx-title { max-width: 560px; margin: 0 0 18px 0; color: #ffffff; font-size: clamp(22px, 3vw, 27px); line-height: 1.34; font-weight: 700; letter-spacing: -0.015em; }
  .gx-card .gx-meta { display: flex; align-items: center; color: rgba(255, 255, 255, 0.5); font-size: 11.5px; line-height: 1; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
  .gx-card .gx-meta-sep { margin: 0 12px; opacity: 0.4; }
  .gx-card .gx-meta-level { color: #86efac; }
  .gx-card .gx-meta-level.medium { color: #fde68a; }
  .gx-card .gx-meta-level.high { color: #fca5a5; }
</style>

<div class="gx-card">
  <div class="gx-glow"></div>
  <div class="gx-card-content">
    <p class="gx-kicker">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h8l10 10-8 8L3 11z"/><circle cx="8" cy="8" r="1.5"/></svg>
      В этом блоке вы узнаете
    </p>
    <h2 class="gx-title">Как настроить тарифы почасовой оплаты</h2>
    <div class="gx-meta">
      <span>15–20 минут</span>
      <span class="gx-meta-sep">/</span>
      <span class="gx-meta-level medium">Средняя сложность</span>
    </div>
  </div>
</div>

<script>
(function () {
  var LIGHT_BG = '#ffffff'; var DARK_BG = '#1a1e33';
  function applyBg() {
    var theme = document.documentElement.dataset.theme;
    if (theme !== 'light' && theme !== 'dark') { theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    var bg = theme === 'light' ? LIGHT_BG : DARK_BG;
    document.documentElement.style.backgroundColor = bg; document.body.style.backgroundColor = bg;
  }
  applyBg();
  new MutationObserver(applyBg).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyBg);
})();
</script>

</html>

&nbsp;

Тарифы -- это то, на чём клуб зарабатывает каждый час: тариф задаёт цену часа для игровой зоны, а расписания позволяют менять её по вечерам или в выходные. Прежде чем создавать тариф, определитесь с игровыми зонами, у которых будет собственная цена.

## Шаг 1. Создайте тариф для игровой зоны

Перейдите в <cmd text="Настройки"/> -> <cmd text="Финансовый"/> -> <cmd text="Тарифы"/>. По умолчанию там уже есть два тарифа -- «Цены для станций» и «Цены для терминалов». Можно использовать их или создать новые. В тарифах по умолчанию уже заполнены ненулевые значения: **Стартовый взнос** -- 1, **Минимальный взнос** -- 2, **Почасовая оплата** -- 2, **Начислять каждые (минут)** -- 5, **Бесплатные минуты** -- 1. Если берёте тариф по умолчанию, проверьте эти поля и укажите свои значения. В новом тарифе все суммы равны 0.

1. Откройте тариф (или создайте новый) и назовите его понятно, например Standard.
2. В поле **Филиалы** выберите филиалы, где действует тариф (можно несколько). В новом тарифе филиал подставляется сам, только если в клубе один филиал. В поле **Группы хостов** выберите группы, для которых действует тариф: в списке только группы выбранных филиалов. Если тариф называется Standard, привяжите его к группе Standard. Если одна цена действует сразу на несколько зон, выберите все нужные группы. У группы хостов может быть только один тариф: если выбрать группу, привязанную к другому тарифу (например, группа по умолчанию «Станции» привязана к «Цены для станций»), после сохранения она перейдёт в этот тариф.
3. Заполните **Стартовый взнос** и **Минимальный взнос**. Стартовый взнос -- фиксированная сумма, которая списывается один раз за сеанс, при первой тарификации по тарифу, как клубная плата, без начисления времени. Если сеанс начался с пакета времени, взнос списывается при переходе на почасовую оплату. Минимальный взнос -- минимальная плата за сеанс: меньше этой суммы гость за сеанс не заплатит, даже если играл совсем недолго. Если модель вашего клуба не требует иного, **рекомендуем поставить в оба поля 0**.
4. Укажите стоимость часа в поле **Почасовая оплата** -- это сумма, которая будет списываться у гостя за час игры.
5. **Начислять каждые (минут)** -- интервал тарификации: время оплачивается целыми интервалами, незавершённый интервал не оплачивается. Обычно ставят 1, чтобы гость платил за каждую минуту. В поле **Бесплатные минуты** укажите, сколько минут в начале не оплачиваются по почасовой ставке -- например, чтобы гость успел пополнить баланс (5 для пяти бесплатных минут), или 0, если бесплатное время не нужно.

![](./tariffs-guide.webp){width=1919px height=1079px}

> [!TIP]
>
> Помимо простого почасового тарифа есть пошаговый -- цена меняется в зависимости от того, на какой минуте сеанса находится гость (например, первые 30 минут дороже, дальше дешевле). Подробности -- в той же статье [«Карточка тарифа»](./../../../configure/finance/tariffs/tariff-card.md).

Полный список всех полей карточки тарифа -- в статье [«Карточка тарифа»](./../../../configure/finance/tariffs/tariff-card.md).

## Шаг 2. Добавьте расписание с другой ценой

Если по вечерам или в выходные цена должна быть другой, используйте расписания -- отрезки времени, в которые тариф временно меняется, а затем возвращается к обычному.

Например, нужно, чтобы с 17:00 пятницы до 8:00 понедельника действовала цена 200 ₽ вместо обычных 150 ₽.

1. Нажмите <cmd text="Создать расписание"/> и откройте его.
2. Заполните поля так же, как в основном тарифе, но укажите нужную цену -- в примере это 200 ₽. Учтите, что **Бесплатные минуты** начинаются заново каждый раз, когда сеанс переходит в расписание или обратно, и оставшееся время гостя их учитывает.
3. В таблице справа отметьте мышкой дни и время, когда действует это расписание. Шаг выделения -- 30 минут, время -- местное время филиала.

![](./tariffs-guide-2.webp){width=1919px height=1079px}

## Шаг 3. Повторите для остальных зон

Создайте тариф для каждой игровой зоны клуба по этой же инструкции.

> [!NOTE]
> 
> Это ориентир, а не исчерпывающая инструкция по ценообразованию -- как именно выстраивать цену по часам и дням для конкретно вашего клуба, лучше решать самостоятельно, ориентируясь на загрузку и другие факторы.

## Результат

- У каждой игровой зоны свой тариф: за час игры с гостя списывается **Почасовая оплата** этой зоны.
- В дни и часы, отмеченные в расписании, тариф временно действует по другой цене, а затем возвращается к обычной.
