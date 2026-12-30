---
title: Проблемы подключения клиентских ПК
order: 2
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
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L14.71 3.86a2 2 0 0 0-3.42 0Z"/></svg>
      В этом блоке вы узнаете
    </p>
    <h2 class="gx-title">Что проверить, если клиентский ПК не подключается к серверу</h2>
    <div class="gx-meta">
      <span>10–15 минут</span>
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

Бесконечно висит этап загрузки Gizmo Client, иконка сервера в левом нижнем углу экрана красная, ПК вообще не появляется в <cmd text="Станции"/> -> <cmd text="Компьютеры"/> в Gizmo Manager, или отображается отключённым на карте клуба? Прежде чем писать в поддержку, стоит пройтись по базовому чек-листу -- в девяти случаях из десяти дело в одной из причин ниже.

Пройдите проверки по порядку: лицензии, сеть, сам клиент и привязка ПК в Gizmo Manager.

## Шаг 1. Убедитесь, что клубу достаточно лицензий

Возможно, вы подключили игровых мест больше, чем позволяет подписка, или её данные не обновились.

1. В Gizmo Manager откройте **Настройки -> Организация -> Подписка**.
2. Проверьте, что подписка активна, а в поле лицензий указано не меньше лицензий, чем игровых мест, которые вы подключили, -- включая консоли.

## Шаг 2. Проверьте сеть

-  Клиентский ПК должен находиться в той же локальной сети, что и сервер. Автоматическое обнаружение работает только в пределах одной подсети: если ПК и сервер в разных подсетях (например, за разными роутерами), клиент сервер не найдёт. Как это проверить и как узнать локальный IP сервера -- в инструкции [«Доступ к Gizmo по сети»](./network-access.md).

-  Проверьте правила в <cmd text="Настройки"/> -> <cmd text="Сервер"/> -> <cmd text="Сеть"/>, блок **Правила подключения** (по умолчанию все правила выключены):

   -  **Автоматическое обнаружение** -- сервер рассылает свой адрес по сети клуба, и клиентские ПК находят его сами. Если правило выключено, клиент подключится, только если адрес сервера в нём уже сохранён: найден раньше или задан вручную. Сервер читает это правило при запуске: после включения перезапустите Gizmo Server. Если сервер работает в контейнере, правило не показывается.

   -  **Только зарегистрированные** -- когда правило включено, сервер отклоняет новые компьютеры. Такой ПК не появится в <cmd text="Станции"/> -> <cmd text="Компьютеры"/>: добавьте его вручную или временно выключите правило.

   Подробнее -- в статье [«Сеть»](./../../configure/server/network.md).

-  Проверьте, не блокирует ли соединение антивирус или файрвол на клиентском ПК или на сервере -- Gizmo Client и Gizmo Server должны свободно обмениваться данными по локальной сети.

## Шаг 3. Проверьте сам клиент

-  Убедитесь, что Gizmo Client установлен именно той версией, которая совместима с текущей версией Gizmo Server -- рекомендуем скачивать установщик из <cmd text="Настройки"/> -> <cmd text="Другое"/> -> <cmd text="О программе"/>, блок **Загрузки**, в самом Gizmo Manager, а не использовать старый установщик с другого ПК.

-  Проверьте, к какому адресу подключается ПК. Войдите на нём в режим обслуживания -- см. шаг 3 инструкции [«Как свернуть, отключить или удалить оболочку»](./remove-shell.md) -- и посмотрите блок **Подключение к серверу**. ПК запоминает адрес сервера, даже если нашёл его автоматически, и другой сам не ищет. Если адрес сервера изменился, укажите новый и нажмите **Сохранить подключение**.

-  Перезапустите Gizmo Client и сам ПК -- часть проблем с подключением решается обычной перезагрузкой, как бы банально это ни звучало.

-  Проверьте, что на клиентском ПК не запущено несколько экземпляров Gizmo Client одновременно.

-  Если сервер давно не обновлялся, обновите его до последней версии -- см. инструкцию [«Как обновить Gizmo»](./../operations/update-gizmo.md).

-  Если оболочка запускается, но зависает на чёрном экране, -- проблема не в подключении: см. инструкцию [«Чёрный экран или долгий запуск Gizmo Client»](./client-startup-troubleshooting.md).

## Шаг 4. Проверьте привязку в Gizmo Manager

-  Откройте <cmd text="Станции"/> -> <cmd text="Компьютеры"/> -- ПК должен появиться здесь хотя бы раз после успешного подключения к серверу. Если ПК не появляется вообще -- проблема на уровне сети или установки клиента, а не привязки, и дальше искать в настройках станции смысла нет.

-  Если ПК появился, но не работает как ожидается, проверьте, что для него указаны **Группа станций** и **слой карты**: без слоя карты ПК не появится на карте клуба в разделе <cmd text="Карта"/>, а без группы станций на нём никто не сможет войти. Филиал ПК определяется его группой станций; поле **Филиал** в карточке компьютера только сужает списки **Группа станций**, **Слои карты** и **Контроллер**.

## Шаг 5. Если ничего не помогло -- обратитесь в поддержку

Обратитесь в поддержку Gizmo и опишите:

- на каком именно этапе останавливается подключение (загрузка, красная иконка сервера, ПК не появляется в списке);
- что из списка выше вы уже проверили.

Это ускорит диагностику в разы -- поддержке не придётся заново проходить с вами то, что вы уже сделали.

## Результат

Клиентский ПК подключается к серверу: появляется в <cmd text="Станции"/> -> <cmd text="Компьютеры"/> и отображается на карте клуба в разделе <cmd text="Карта"/>. Если причину найти не удалось, у поддержки Gizmo есть всё нужное для быстрой диагностики.
