const state = {
      fileName: '',
      rawPosts: [],
      posts: [],
      filteredPosts: [],
      comments: [],
      filteredComments: [],
      users: new Map(),
      expandedPostId: null,
      activeTab: 'dashboard',
      language: 'ru',
      localExports: [],
      globalSearchResults: [],
      schedulerRuns: [],
      schedulerEnabled: false,
      watchEnabled: false,
      sqliteCharts: null,
      serverBacked: false,
      serverSummary: null,
      serverFilteredSummary: null,
      serverPostsMeta: null,
      postsLimit: 100
    };

    const el = {
      appVersion: document.getElementById('appVersion'),
      fileInput: document.getElementById('jsonFile'),
      selectedFileName: document.getElementById('selectedFileName'),
      localExportSelect: document.getElementById('localExportSelect'),
      localExportSort: document.getElementById('localExportSort'),
      openLocalExport: document.getElementById('openLocalExport'),
      localExportStatus: document.getElementById('localExportStatus'),
      themeToggle: document.getElementById('themeToggle'),
      languageSelect: document.getElementById('languageSelect'),
      tabs: document.querySelectorAll('.tab'),
      dashboardView: document.getElementById('dashboardView'),
      postsView: document.getElementById('postsView'),
      globalSearchView: document.getElementById('globalSearchView'),
      exportView: document.getElementById('exportView'),
      searchText: document.getElementById('searchText'),
      filterUserId: document.getElementById('filterUserId'),
      filterUsername: document.getElementById('filterUsername'),
      filterDateFrom: document.getElementById('filterDateFrom'),
      filterDateTo: document.getElementById('filterDateTo'),
      filterEmoji: document.getElementById('filterEmoji'),
      filterMedia: document.getElementById('filterMedia'),
      filterReplies: document.getElementById('filterReplies'),
      metricFile: document.getElementById('metricFile'),
      metricPosts: document.getElementById('metricPosts'),
      metricComments: document.getElementById('metricComments'),
      metricUsers: document.getElementById('metricUsers'),
      metricReactions: document.getElementById('metricReactions'),
      compareFrom: document.getElementById('compareFrom'),
      compareTo: document.getElementById('compareTo'),
      runCompare: document.getElementById('runCompare'),
      compareStatus: document.getElementById('compareStatus'),
      compareResults: document.getElementById('compareResults'),
      commentsByDayChart: document.getElementById('commentsByDayChart'),
      topUsersChart: document.getElementById('topUsersChart'),
      topEmojiChart: document.getElementById('topEmojiChart'),
      topPostsChart: document.getElementById('topPostsChart'),
      activityHeatmap: document.getElementById('activityHeatmap'),
      daysStatus: document.getElementById('daysStatus'),
      usersStatus: document.getElementById('usersStatus'),
      emojiStatus: document.getElementById('emojiStatus'),
      postsStatus: document.getElementById('postsStatus'),
      heatmapStatus: document.getElementById('heatmapStatus'),
      globalSearchQuery: document.getElementById('globalSearchQuery'),
      globalSearchChannel: document.getElementById('globalSearchChannel'),
      globalSearchUser: document.getElementById('globalSearchUser'),
      globalSearchDateFrom: document.getElementById('globalSearchDateFrom'),
      globalSearchDateTo: document.getElementById('globalSearchDateTo'),
      globalSearchLimit: document.getElementById('globalSearchLimit'),
      runGlobalSearch: document.getElementById('runGlobalSearch'),
      globalSearchStatus: document.getElementById('globalSearchStatus'),
      globalSearchBody: document.getElementById('globalSearchBody'),
      tableStatus: document.getElementById('tableStatus'),
      postsBody: document.getElementById('postsBody'),
      drawerBackdrop: document.getElementById('drawerBackdrop'),
      userDrawer: document.getElementById('userDrawer'),
      drawerUserName: document.getElementById('drawerUserName'),
      drawerUserMeta: document.getElementById('drawerUserMeta'),
      drawerBody: document.getElementById('drawerBody'),
      closeDrawer: document.getElementById('closeDrawer'),
      exportChannel: document.getElementById('exportChannel'),
      configTelegramSession: document.getElementById('configTelegramSession'),
      configApiId: document.getElementById('configApiId'),
      configApiHash: document.getElementById('configApiHash'),
      configOutputFile: document.getElementById('configOutputFile'),
      configPostLimit: document.getElementById('configPostLimit'),
      configIncrementalLookbackPosts: document.getElementById('configIncrementalLookbackPosts'),
      configPostsPauseSeconds: document.getElementById('configPostsPauseSeconds'),
      configPostsPauseAfterPosts: document.getElementById('configPostsPauseAfterPosts'),
      configPostgresHost: document.getElementById('configPostgresHost'),
      configPostgresPort: document.getElementById('configPostgresPort'),
      configPostgresDb: document.getElementById('configPostgresDb'),
      configPostgresUser: document.getElementById('configPostgresUser'),
      configPostgresPassword: document.getElementById('configPostgresPassword'),
      configPostgresTable: document.getElementById('configPostgresTable'),
      configLlmEndpoint: document.getElementById('configLlmEndpoint'),
      configLlmModel: document.getElementById('configLlmModel'),
      exportFormat: document.getElementById('exportFormat'),
      exportMedia: document.getElementById('exportMedia'),
      exportAnonymize: document.getElementById('exportAnonymize'),
      exportIncremental: document.getElementById('exportIncremental'),
      resumeScheduler: document.getElementById('resumeScheduler'),
      updateModes: document.querySelectorAll('input[name="updateMode"]'),
      modeDetail: document.getElementById('modeDetail'),
      modeSummary: document.getElementById('modeSummary'),
      exportFormatField: document.getElementById('exportFormatField'),
      incrementalField: document.getElementById('incrementalField'),
      lookbackField: document.getElementById('lookbackField'),
      schedulerIntervalField: document.getElementById('schedulerIntervalField'),
      watchPollField: document.getElementById('watchPollField'),
      watchActiveField: document.getElementById('watchActiveField'),
      schedulerInterval: document.getElementById('schedulerInterval'),
      startScheduler: document.getElementById('startScheduler'),
      stopScheduler: document.getElementById('stopScheduler'),
      schedulerStatus: document.getElementById('schedulerStatus'),
      refreshSchedulerHistory: document.getElementById('refreshSchedulerHistory'),
      schedulerHistoryList: document.getElementById('schedulerHistoryList'),
      schedulerRunDetails: document.getElementById('schedulerRunDetails'),
      watchPollInterval: document.getElementById('watchPollInterval'),
      watchActivePosts: document.getElementById('watchActivePosts'),
      startWatch: document.getElementById('startWatch'),
      stopWatch: document.getElementById('stopWatch'),
      watchStatus: document.getElementById('watchStatus'),
      saveConfig: document.getElementById('saveConfig'),
      startExport: document.getElementById('startExport'),
      exportStatus: document.getElementById('exportStatus'),
      exportProgress: document.getElementById('exportProgress')
    };

    const translations = {
      ru: {
        heroSubtitle: 'Загрузите JSON-экспорт и изучайте посты, комментарии, реакции и активность пользователей.',
        uploadJson: 'Загрузить JSON-файл',
        chooseFile: 'Выбор файла',
        noFileSelected: 'Файл не выбран',
        loadingExports: 'Загрузка экспортов...',
        noLocalExports: 'В data/raw нет JSON-экспортов',
        openLocalExport: 'Открыть локальный экспорт',
        sortByDate: 'По дате',
        sortByChannel: 'По каналу',
        localExportsStaticMode: 'Экспорты из data/raw доступны при запуске через сервер.',
        localExportsLoaded: 'Локальных экспортов',
        localExportLoadFailed: 'Не удалось загрузить локальный экспорт',
        nightTheme: 'Ночная тема',
        lightTheme: 'Светлая тема',
        postsPage: 'Страница постов',
        globalSearch: 'Глобальный поиск',
        globalSearchReady: 'Введите запрос',
        globalSearchRunning: 'Поиск...',
        globalSearchNoResults: 'Ничего не найдено',
        globalSearchFailed: 'Не удалось выполнить поиск',
        globalSearchPlaceholder: 'слово, фраза или FTS-запрос',
        globalSearchUserPlaceholder: 'user_id или username',
        runSearch: 'Искать',
        limit: 'Лимит',
        user: 'Пользователь',
        comment: 'Комментарий',
        links: 'Ссылки',
        export: 'Экспорт',
        search: 'Поиск',
        searchPlaceholder: 'Текст, post_id, comment_id',
        dateFrom: 'Дата от',
        dateTo: 'Дата до',
        emoji: 'Эмодзи',
        all: 'Все',
        onlyMedia: 'Только с медиа',
        onlyReplies: 'Только ответы',
        file: 'Файл',
        postsCount: 'Постов',
        commentsCount: 'Комментариев',
        uniqueUsers: 'Уникальных пользователей',
        reactionsCount: 'Реакций',
        periodCompare: 'Сравнение периодов',
        compareFrom: 'Период от',
        compareTo: 'Период до',
        runCompare: 'Сравнить',
        compareChooseDates: 'Выберите даты',
        compareNoData: 'Нет данных для сравнения',
        compareCurrent: 'Текущий',
        comparePrevious: 'Предыдущий',
        compareDelta: 'Разница',
        comparePercent: '%',
        compareInvalidPeriod: 'Дата "до" должна быть позже даты "от"',
        compareComments: 'Comments',
        compareUsers: 'Users',
        compareReactions: 'Reactions',
        commentsByDay: 'Комментарии по дням',
        activityHeatmap: 'Тепловая карта активности',
        heatmapHour: 'Час',
        weekdayShort: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
        topUsers: 'Топ пользователей',
        topEmoji: 'Топ эмодзи',
        topPosts: 'Самые обсуждаемые посты',
        channelPosts: 'Посты канала',
        date: 'Дата',
        views: 'Просмотры',
        comments: 'Комментарии',
        reactions: 'Реакции',
        media: 'Медиа',
        exportRun: 'Запуск экспорта',
        channel: 'Каналы',
        channelPlaceholder: 'channel, another_channel или https://t.me/channel',
        format: 'Формат',
        postsPauseSeconds: 'Пауза, секунд',
        postsPauseAfterPosts: 'Пауза каждые N постов',
        downloadMedia: 'Скачать медиа',
        anonymization: 'Анонимизация',
        incremental: 'Обновлять существующий архив',
        modeTitle: 'Как обновлять данные?', modeOnce: 'Один раз', modeSchedule: 'По расписанию', modeWatch: 'Следить за обновлениями',
        modeOnceHelp: 'Экспорт начнётся сейчас и завершится после обработки.',
        modeScheduleHelp: 'Первый экспорт начнётся сразу, затем будет повторяться с выбранным интервалом.',
        modeWatchHelp: 'Watch получает события и периодически проверяет последние посты.',
        modeOnceDetail: 'Повторный запуск выполняется вручную.',
        modeScheduleDetail: 'Если экспорт ещё работает, очередной запуск пропускается. После перезапуска dashboard расписание нужно возобновить вручную; экспорт начнётся сразу.',
        modeWatchDetail: 'Watch — длительный процесс; обновления зависят от событий Telegram и периодической проверки. Данные сохраняются в JSON-архив.',
        lookbackLabel: 'Перепроверять последних старых постов', lookbackHelp: 'При обновлении проверяются новые комментарии и реакции. Более старые посты вне этого окна не проверяются.',
        summaryFormat: 'Формат',
        summaryChannel: 'Каналы', summaryMode: 'Режим', summaryInterval: 'Интервал, мин', summaryPoll: 'Проверка, сек', summaryActive: 'Последних постов', summaryArchive: 'Архив', summaryIncremental: 'Обновлять; перепроверять старых постов', summaryFull: 'Новый экспорт', summaryWatchArchive: 'JSON-архив Watch', summaryEmpty: 'не указаны',
        schedulerMode: 'Scheduler mode',
        schedulerInterval: 'Интервал, минут',
        schedulerHistory: 'История Scheduler',
        refreshHistory: 'Обновить',
        noSchedulerRuns: 'Запусков Scheduler пока нет',
        loadingHistory: 'Загрузка истории...',
        historyLoadFailed: 'Не удалось загрузить историю Scheduler',
        runDetailsLoadFailed: 'Не удалось загрузить карточку запуска',
        runQueued: 'В очереди',
        runRunning: 'Выполняется',
        runSuccess: 'Успешно',
        runPartial: 'Частично',
        runFailed: 'Ошибка',
        runSkipped: 'Пропущен',
        runCancelled: 'Отменен',
        watchMode: 'Watch mode',
        watchPollInterval: 'Интервал проверки, секунд',
        watchActivePosts: 'Проверять последних постов',
        saveEnv: 'Сохранить .env',
        startExport: 'Запустить экспорт',
        startScheduler: 'Запустить расписание',
        stopScheduler: 'Остановить scheduler',
        startWatch: 'Начать наблюдение',
        stopWatch: 'Остановить watch',
        resumeScheduler: '\u0412\u043e\u0437\u043e\u0431\u043d\u043e\u0432\u0438\u0442\u044c',
        schedulerRecovery: '\u0420\u0430\u0441\u043f\u0438\u0441\u0430\u043d\u0438\u0435 \u043f\u0440\u0438\u043e\u0441\u0442\u0430\u043d\u043e\u0432\u043b\u0435\u043d\u043e. \u0412\u043e\u0437\u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d\u0438\u0435 \u0441\u0440\u0430\u0437\u0443 \u0437\u0430\u043f\u0443\u0441\u0442\u0438\u0442 \u044d\u043a\u0441\u043f\u043e\u0440\u0442.',
        schedulerNotStarted: 'Scheduler не запущен',
        schedulerStarting: 'Запуск scheduler...',
        schedulerRunning: 'Scheduler активен',
        schedulerStopped: 'Scheduler остановлен',
        schedulerStartFailed: 'Не удалось запустить scheduler',
        schedulerStopFailed: 'Не удалось остановить scheduler',
        watchNotStarted: 'Watch не запущен',
        watchStarting: 'Запуск watch...',
        watchRunning: 'Watch активен',
        watchStopped: 'Watch остановлен',
        watchStartFailed: 'Не удалось запустить watch',
        watchStopFailed: 'Не удалось остановить watch',
        watchPollRequired: 'Watch poll должен быть не меньше 5 секунд',
        watchActivePostsRequired: 'Watch active posts должен быть не меньше 1',
        updatedPosts: 'Обновлений',
        schedulerIntervalRequired: 'Интервал должен быть не меньше 1 минуты',
        nextRun: 'Следующий запуск',
        lastRun: 'Последний запуск',
        skippedRuns: 'Пропущено запусков',
        exportNotStarted: 'Экспорт ещё не запускался.',
        close: 'Закрыть',
        language: 'Язык',
        noData: 'Нет данных',
        rows: 'строк',
        chooseJson: 'Выберите JSON-файл',
        noLoadedData: 'Нет загруженных данных',
        noPostsForFilters: 'Нет постов для выбранных фильтров',
        posts: 'постов',
        collapse: 'Свернуть',
        expand: 'Развернуть',
        openInTg: 'Открыть в TG',
        noText: '[без текста]',
        viewsPill: 'просмотров',
        commentsPill: 'комментариев',
        noComments: 'Комментариев нет',
        openComment: 'Открыть комментарий',
        userComments: 'Комментарии',
        firstComment: 'Первый комментарий',
        lastComment: 'Последний комментарий',
        saveEnvProgress: 'Сохранение .env...',
        saveEnvFailed: 'Не удалось сохранить .env',
        envSaved: '.env сохранён',
        clearSecret: 'Удалить сохранённый секрет',
        secretSaved: 'Сохранён; оставьте пустым, чтобы не менять',
        error: 'Ошибка',
        channelRequired: 'Укажите хотя бы один канал',
        starting: 'Запуск...',
        exportStarting: 'Запуск экспорта...',
        exportStartFailed: 'Не удалось запустить экспорт',
        statusError: 'Ошибка статуса',
        noLogs: 'Нет логов',
        exportRunning: 'Экспорт выполняется',
        ready: 'Готово',
        exportDone: 'Экспорт завершён',
        exportFailed: 'Экспорт завершился с ошибкой',
        currentChannel: 'Текущий канал',
        completedChannels: 'Готово',
        failedChannels: 'Ошибки',
        lastError: 'Последняя ошибка',
        openMedia: 'Открыть медиа',
        jsonMustBeArray: 'JSON должен быть массивом постов'
      },
      en: {
        heroSubtitle: 'Upload a JSON export and explore posts, comments, reactions, and user activity.',
        uploadJson: 'Upload JSON file',
        chooseFile: 'Choose file',
        noFileSelected: 'No file selected',
        loadingExports: 'Loading exports...',
        noLocalExports: 'No JSON exports in data/raw',
        openLocalExport: 'Open local export',
        sortByDate: 'By date',
        sortByChannel: 'By channel',
        localExportsStaticMode: 'Server mode loads exports from data/raw.',
        localExportsLoaded: 'Local exports',
        localExportLoadFailed: 'Could not load local export',
        nightTheme: 'Dark theme',
        lightTheme: 'Light theme',
        postsPage: 'Posts page',
        globalSearch: 'Global search',
        globalSearchReady: 'Enter a query',
        globalSearchRunning: 'Searching...',
        globalSearchNoResults: 'No results',
        globalSearchFailed: 'Could not run search',
        globalSearchPlaceholder: 'word, phrase, or FTS query',
        globalSearchUserPlaceholder: 'user_id or username',
        runSearch: 'Search',
        limit: 'Limit',
        user: 'User',
        comment: 'Comment',
        links: 'Links',
        export: 'Export',
        search: 'Search',
        searchPlaceholder: 'Text, post_id, comment_id',
        dateFrom: 'Date from',
        dateTo: 'Date to',
        emoji: 'Emoji',
        all: 'All',
        onlyMedia: 'Only with media',
        onlyReplies: 'Only replies',
        file: 'File',
        postsCount: 'Posts',
        commentsCount: 'Comments',
        uniqueUsers: 'Unique users',
        reactionsCount: 'Reactions',
        periodCompare: 'Period comparison',
        compareFrom: 'Period from',
        compareTo: 'Period to',
        runCompare: 'Compare',
        compareChooseDates: 'Choose dates',
        compareNoData: 'No data to compare',
        compareCurrent: 'Current',
        comparePrevious: 'Previous',
        compareDelta: 'Delta',
        comparePercent: '%',
        compareInvalidPeriod: '"To" date must be later than "from" date',
        compareComments: 'Comments',
        compareUsers: 'Users',
        compareReactions: 'Reactions',
        commentsByDay: 'Comments by day',
        activityHeatmap: 'Activity heatmap',
        heatmapHour: 'Hour',
        weekdayShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        topUsers: 'Top users',
        topEmoji: 'Top emoji',
        topPosts: 'Most discussed posts',
        channelPosts: 'Channel posts',
        date: 'Date',
        views: 'Views',
        comments: 'Comments',
        reactions: 'Reactions',
        media: 'Media',
        exportRun: 'Run export',
        channel: 'Channels',
        channelPlaceholder: 'channel, another_channel or https://t.me/channel',
        format: 'Format',
        postsPauseSeconds: 'Pause, seconds',
        postsPauseAfterPosts: 'Pause every N posts',
        downloadMedia: 'Download media',
        anonymization: 'Anonymization',
        incremental: 'Update existing archive',
        modeTitle: 'How should data be updated?', modeOnce: 'Once', modeSchedule: 'On a schedule', modeWatch: 'Watch for updates',
        modeOnceHelp: 'Export starts now and stops when processing finishes.',
        modeScheduleHelp: 'The first export starts immediately, then repeats at the selected interval.',
        modeWatchHelp: 'Watch receives events and periodically checks recent posts.',
        modeOnceDetail: 'Run another export manually to update the data.',
        modeScheduleDetail: 'A run is skipped if an export is still running. After a dashboard restart, resume the schedule manually; an export starts immediately.',
        modeWatchDetail: 'Watch is a long-running process; updates depend on Telegram events and periodic checks. Data is saved in a JSON archive.',
        lookbackLabel: 'Older posts to recheck', lookbackHelp: 'Updates check for new comments and reactions. Older posts outside this window are not checked.',
        summaryFormat: 'Format',
        summaryChannel: 'Channels', summaryMode: 'Mode', summaryInterval: 'Interval, min', summaryPoll: 'Check interval, sec', summaryActive: 'Recent posts', summaryArchive: 'Archive', summaryIncremental: 'Update; older posts to recheck', summaryFull: 'New export', summaryWatchArchive: 'Watch JSON archive', summaryEmpty: 'not specified',
        schedulerMode: 'Scheduler mode',
        schedulerInterval: 'Interval, minutes',
        schedulerHistory: 'Scheduler history',
        refreshHistory: 'Refresh',
        noSchedulerRuns: 'No Scheduler runs yet',
        loadingHistory: 'Loading history...',
        historyLoadFailed: 'Could not load Scheduler history',
        runDetailsLoadFailed: 'Could not load run details',
        runQueued: 'Queued',
        runRunning: 'Running',
        runSuccess: 'Success',
        runPartial: 'Partial',
        runFailed: 'Failed',
        runSkipped: 'Skipped',
        runCancelled: 'Cancelled',
        watchMode: 'Watch mode',
        watchPollInterval: 'Check interval, seconds',
        watchActivePosts: 'Recent posts to check',
        saveEnv: 'Save .env',
        startExport: 'Start export',
        startScheduler: 'Start schedule',
        stopScheduler: 'Stop scheduler',
        startWatch: 'Start watching',
        stopWatch: 'Stop watch',
        resumeScheduler: 'Resume saved schedule',
        schedulerRecovery: 'Saved schedule is paused. Resume starts an export immediately.',
        schedulerNotStarted: 'Scheduler is not running',
        schedulerStarting: 'Starting scheduler...',
        schedulerRunning: 'Scheduler is active',
        schedulerStopped: 'Scheduler stopped',
        schedulerStartFailed: 'Could not start scheduler',
        schedulerStopFailed: 'Could not stop scheduler',
        watchNotStarted: 'Watch is not running',
        watchStarting: 'Starting watch...',
        watchRunning: 'Watch is active',
        watchStopped: 'Watch stopped',
        watchStartFailed: 'Could not start watch',
        watchStopFailed: 'Could not stop watch',
        watchPollRequired: 'Watch poll must be at least 5 seconds',
        watchActivePostsRequired: 'Watch active posts must be at least 1',
        updatedPosts: 'Updates',
        schedulerIntervalRequired: 'Interval must be at least 1 minute',
        nextRun: 'Next run',
        lastRun: 'Last run',
        skippedRuns: 'Skipped runs',
        exportNotStarted: 'Export has not started yet.',
        close: 'Close',
        language: 'Language',
        noData: 'No data',
        rows: 'rows',
        chooseJson: 'Choose a JSON file',
        noLoadedData: 'No loaded data',
        noPostsForFilters: 'No posts for selected filters',
        posts: 'posts',
        collapse: 'Collapse',
        expand: 'Expand',
        openInTg: 'Open in TG',
        noText: '[no text]',
        viewsPill: 'views',
        commentsPill: 'comments',
        noComments: 'No comments',
        openComment: 'Open comment',
        userComments: 'Comments',
        firstComment: 'First comment',
        lastComment: 'Last comment',
        saveEnvProgress: 'Saving .env...',
        saveEnvFailed: 'Could not save .env',
        envSaved: '.env saved',
        clearSecret: 'Delete saved secret',
        secretSaved: 'Saved; leave blank to keep',
        error: 'Error',
        channelRequired: 'Enter at least one channel',
        starting: 'Starting...',
        exportStarting: 'Starting export...',
        exportStartFailed: 'Could not start export',
        statusError: 'Status error',
        noLogs: 'No logs',
        exportRunning: 'Export is running',
        ready: 'Ready',
        exportDone: 'Export completed',
        exportFailed: 'Export failed with code',
        currentChannel: 'Current channel',
        completedChannels: 'Completed',
        failedChannels: 'Failed',
        lastError: 'Last error',
        openMedia: 'Open media',
        jsonMustBeArray: 'JSON must be an array of posts'
      },
      zh: {
        heroSubtitle: '上传 JSON 导出文件，查看帖子、评论、反应和用户活跃度。',
        uploadJson: '上传 JSON 文件',
        chooseFile: '选择文件',
        noFileSelected: '未选择文件',
        loadingExports: '正在加载导出...',
        noLocalExports: 'data/raw 中没有 JSON 导出',
        openLocalExport: '打开本地导出',
        sortByDate: '按日期',
        sortByChannel: '按频道',
        localExportsStaticMode: '服务器模式会从 data/raw 加载导出。',
        localExportsLoaded: '本地导出',
        localExportLoadFailed: '无法加载本地导出',
        nightTheme: '夜间主题',
        lightTheme: '浅色主题',
        postsPage: '帖子页面',
        globalSearch: '全局搜索',
        globalSearchReady: '请输入查询',
        globalSearchRunning: '正在搜索...',
        globalSearchNoResults: '没有结果',
        globalSearchFailed: '无法执行搜索',
        globalSearchPlaceholder: '词、短语或 FTS 查询',
        globalSearchUserPlaceholder: 'user_id 或 username',
        runSearch: '搜索',
        limit: '限制',
        user: '用户',
        comment: '评论',
        links: '链接',
        export: '导出',
        search: '搜索',
        searchPlaceholder: '文本、post_id、comment_id',
        dateFrom: '开始日期',
        dateTo: '结束日期',
        emoji: '表情',
        all: '全部',
        onlyMedia: '仅含媒体',
        onlyReplies: '仅回复',
        file: '文件',
        postsCount: '帖子',
        commentsCount: '评论',
        uniqueUsers: '唯一用户',
        reactionsCount: '反应',
        periodCompare: '周期对比',
        compareFrom: '开始日期',
        compareTo: '结束日期',
        runCompare: '对比',
        compareChooseDates: '请选择日期',
        compareNoData: '没有可对比的数据',
        compareCurrent: '当前',
        comparePrevious: '上一周期',
        compareDelta: '差值',
        comparePercent: '%',
        compareInvalidPeriod: '结束日期必须晚于开始日期',
        compareComments: 'Comments',
        compareUsers: 'Users',
        compareReactions: 'Reactions',
        commentsByDay: '每日评论',
        activityHeatmap: '活动热力图',
        heatmapHour: '小时',
        weekdayShort: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
        topUsers: '热门用户',
        topEmoji: '热门表情',
        topPosts: '讨论最多的帖子',
        channelPosts: '频道帖子',
        date: '日期',
        views: '浏览量',
        comments: '评论',
        reactions: '反应',
        media: '媒体',
        exportRun: '运行导出',
        channel: '频道',
        channelPlaceholder: 'channel, another_channel 或 https://t.me/channel',
        format: '格式',
        postsPauseSeconds: '暂停秒数',
        postsPauseAfterPosts: '每 N 篇帖子暂停',
        downloadMedia: '下载媒体',
        anonymization: '匿名化',
        incremental: '更新现有归档',
        modeTitle: '如何更新数据？', modeOnce: '单次', modeSchedule: '按计划', modeWatch: '持续监控更新',
        modeOnceHelp: '立即开始导出，处理完成后停止。',
        modeScheduleHelp: '立即开始首次导出，之后按选定间隔重复。',
        modeWatchHelp: 'Watch 接收事件并定期检查近期帖子。',
        modeOnceDetail: '需要更新时，请手动再次运行导出。',
        modeScheduleDetail: '如果导出仍在运行，则跳过本次计划。重启 dashboard 后须手动恢复计划，恢复后立即开始导出。',
        modeWatchDetail: 'Watch 是持续运行的进程；更新取决于 Telegram 事件和定期检查。数据保存在 JSON 归档中。',
        lookbackLabel: '重新检查的旧帖子数量', lookbackHelp: '更新时会检查新评论和反应，不会检查此范围之外的旧帖子。',
        summaryFormat: '格式',
        summaryChannel: '频道', summaryMode: '模式', summaryInterval: '间隔（分钟）', summaryPoll: '检查间隔（秒）', summaryActive: '近期帖子数', summaryArchive: '归档', summaryIncremental: '更新；重新检查旧帖子数', summaryFull: '新导出', summaryWatchArchive: 'Watch JSON 归档', summaryEmpty: '未指定',
        schedulerMode: 'Scheduler mode',
        schedulerInterval: '间隔分钟',
        schedulerHistory: 'Scheduler 历史',
        refreshHistory: '刷新',
        noSchedulerRuns: '还没有 Scheduler 运行记录',
        loadingHistory: '正在加载历史...',
        historyLoadFailed: '无法加载 Scheduler 历史',
        runDetailsLoadFailed: '无法加载运行详情',
        runQueued: '排队中',
        runRunning: '运行中',
        runSuccess: '成功',
        runPartial: '部分成功',
        runFailed: '失败',
        runSkipped: '已跳过',
        runCancelled: '已取消',
        watchMode: 'Watch mode',
        watchPollInterval: '检查间隔（秒）',
        watchActivePosts: '检查近期帖子数量',
        saveEnv: '保存 .env',
        startExport: '开始导出',
        startScheduler: '启动计划',
        stopScheduler: '停止 scheduler',
        startWatch: '开始监控',
        stopWatch: '停止 watch',
        resumeScheduler: '\u6062\u590d\u8ba1\u5212',
        schedulerRecovery: '\u8ba1\u5212\u5df2\u6682\u505c\u3002\u6062\u590d\u540e\u7acb\u5373\u5f00\u59cb\u5bfc\u51fa\u3002',
        schedulerNotStarted: 'Scheduler 未运行',
        schedulerStarting: '正在启动 scheduler...',
        schedulerRunning: 'Scheduler 运行中',
        schedulerStopped: 'Scheduler 已停止',
        schedulerStartFailed: '无法启动 scheduler',
        schedulerStopFailed: '无法停止 scheduler',
        watchNotStarted: 'Watch 未运行',
        watchStarting: '正在启动 watch...',
        watchRunning: 'Watch 运行中',
        watchStopped: 'Watch 已停止',
        watchStartFailed: '无法启动 watch',
        watchStopFailed: '无法停止 watch',
        watchPollRequired: 'Watch poll 至少 5 秒',
        watchActivePostsRequired: 'Watch active posts 至少为 1',
        updatedPosts: '更新',
        schedulerIntervalRequired: '间隔必须至少为 1 分钟',
        nextRun: '下次运行',
        lastRun: '上次运行',
        skippedRuns: '跳过运行',
        exportNotStarted: '导出尚未开始。',
        close: '关闭',
        language: '语言',
        noData: '没有数据',
        rows: '行',
        chooseJson: '请选择 JSON 文件',
        noLoadedData: '没有已加载数据',
        noPostsForFilters: '没有符合筛选条件的帖子',
        posts: '帖子',
        collapse: '收起',
        expand: '展开',
        openInTg: '在 TG 打开',
        noText: '[无文本]',
        viewsPill: '浏览',
        commentsPill: '评论',
        noComments: '没有评论',
        openComment: '打开评论',
        userComments: '评论',
        firstComment: '第一条评论',
        lastComment: '最后一条评论',
        saveEnvProgress: '正在保存 .env...',
        saveEnvFailed: '无法保存 .env',
        envSaved: '.env 已保存',
        clearSecret: '删除已保存的密钥',
        secretSaved: '已保存；留空以保留',
        error: '错误',
        channelRequired: '请输入频道',
        starting: '正在启动...',
        exportStarting: '正在启动导出...',
        exportStartFailed: '无法启动导出',
        statusError: '状态错误',
        noLogs: '没有日志',
        exportRunning: '导出运行中',
        ready: '就绪',
        exportDone: '导出完成',
        exportFailed: '导出失败，代码',
        currentChannel: '当前频道',
        completedChannels: '已完成',
        failedChannels: '失败',
        lastError: '最后错误',
        openMedia: '打开媒体',
        jsonMustBeArray: 'JSON 必须是帖子数组'
      }
    };

    initTheme();
    initLanguage();
    el.fileInput.addEventListener('change', handleFile);
    el.localExportSort.addEventListener('change', renderLocalExports);
    el.openLocalExport.addEventListener('click', openSelectedLocalExport);
    el.themeToggle.addEventListener('click', toggleTheme);
    el.languageSelect.addEventListener('change', () => setLanguage(el.languageSelect.value, true));
    el.tabs.forEach((tab) => tab.addEventListener('click', () => setTab(tab.dataset.tab)));
    [el.searchText, el.filterUserId, el.filterUsername, el.filterDateFrom, el.filterDateTo, el.filterEmoji, el.filterMedia, el.filterReplies]
      .forEach((input) => input.addEventListener('input', applyFilters));
    el.postsBody.addEventListener('click', handlePostsClick);
    el.postsBody.addEventListener('keydown', handlePostsKeydown);
    el.closeDrawer.addEventListener('click', closeUserDrawer);
    el.drawerBackdrop.addEventListener('click', closeUserDrawer);
    el.runCompare.addEventListener('click', runPeriodCompare);
    el.runGlobalSearch.addEventListener('click', runGlobalSearch);
    el.globalSearchQuery.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        runGlobalSearch();
      }
    });
    el.saveConfig.addEventListener('click', saveConfig);
    el.startExport.addEventListener('click', startExport);
    el.startScheduler.addEventListener('click', startScheduler);
    el.stopScheduler.addEventListener('click', stopScheduler);
    el.refreshSchedulerHistory.addEventListener('click', loadSchedulerHistory);
    el.resumeScheduler.addEventListener('click', async () => {
      el.resumeScheduler.disabled = true;
      try {
        const response = await fetch('/api/scheduler/resume', { method: 'POST', headers: { 'X-TG-Request': 'dashboard' } });
        const data = await response.json();
        if (!response.ok || !data.ok) throw new Error(data.error || t('schedulerStartFailed'));
        renderSchedulerStatus(data.scheduler || {});
      } catch (error) {
        el.schedulerStatus.textContent = `${t('error')}: ${error.message}`;
      } finally {
        el.resumeScheduler.disabled = false;
      }
    });
    el.schedulerHistoryList.addEventListener('click', handleSchedulerHistoryClick);
    el.startWatch.addEventListener('click', startWatch);
    el.stopWatch.addEventListener('click', stopWatch);
    el.updateModes.forEach((input) => input.addEventListener('change', updateModeControls));
    [el.exportChannel, el.schedulerInterval, el.watchPollInterval, el.watchActivePosts,
      el.exportIncremental, el.configIncrementalLookbackPosts, el.exportFormat].forEach((input) => {
      input.addEventListener('input', updateModeControls);
      input.addEventListener('change', updateModeControls);
    });

    function updateModeControls() {
      const mode = Array.from(el.updateModes).find((input) => input.checked)?.value || 'once';
      const watch = mode === 'watch';
      const schedule = mode === 'schedule';
      el.schedulerIntervalField.hidden = !schedule;
      el.watchPollField.hidden = !watch;
      el.watchActiveField.hidden = !watch;
      el.exportFormatField.hidden = watch;
      el.incrementalField.hidden = watch;
      el.lookbackField.hidden = watch || !el.exportIncremental.checked;
      el.startExport.hidden = mode !== 'once';
      el.startScheduler.hidden = !schedule;
      el.startWatch.hidden = !watch;
      el.modeDetail.textContent = t(watch ? 'modeWatchDetail' : schedule ? 'modeScheduleDetail' : 'modeOnceDetail');
      const parts = [
        `${t('summaryChannel')}: ${el.exportChannel.value.trim() || t('summaryEmpty')}`,
        `${t('summaryMode')}: ${t(watch ? 'modeWatch' : schedule ? 'modeSchedule' : 'modeOnce')}`
      ];
      if (schedule) parts.push(`${t('summaryInterval')}: ${el.schedulerInterval.value || '—'}`);
      if (watch) {
        parts.push(`${t('summaryPoll')}: ${el.watchPollInterval.value || '—'}`);
        parts.push(`${t('summaryActive')}: ${el.watchActivePosts.value || '—'}`);
        parts.push(`${t('summaryArchive')}: ${t('summaryWatchArchive')}`);
      } else {
        parts.push(`${t('summaryFormat')}: ${el.exportFormat.value}`);
        const archive = el.exportIncremental.checked
          ? `${t('summaryIncremental')}: ${el.configIncrementalLookbackPosts.value || el.configIncrementalLookbackPosts.placeholder}`
          : t('summaryFull');
        parts.push(`${t('summaryArchive')}: ${archive}`);
      }
      el.modeSummary.textContent = parts.join(' · ');
    }

    async function handleFile(event) {
      const file = event.target.files[0];

      if (!file) {
        el.selectedFileName.textContent = t('noFileSelected');
        return;
      }

      try {
        const text = await file.text();
        const data = JSON.parse(text);
        loadExportData(file.name, data);
      } catch (error) {
        showLoadError(error);
      }
    }

    function loadExportData(fileName, data, sqliteCharts = null) {
      if (!Array.isArray(data)) {
        throw new Error(t('jsonMustBeArray'));
      }

      state.fileName = fileName;
      el.selectedFileName.textContent = fileName;
      el.tableStatus.classList.remove('error');
      parseExport(data);
      state.serverBacked = false;
      state.serverSummary = null;
      state.serverFilteredSummary = null;
      state.serverPostsMeta = null;
      state.sqliteCharts = sqliteCharts;
      populateEmojiFilter();
      applyFilters();
    }

    function loadServerExportData(fileName, summary, charts, postsPayload) {
      state.fileName = fileName;
      el.selectedFileName.textContent = fileName;
      el.tableStatus.classList.remove('error');
      parseExport(postsPayload.posts || []);
      state.serverBacked = true;
      state.serverSummary = summary;
      state.serverFilteredSummary = summary;
      state.serverPostsMeta = {
        total: postsPayload.total || 0,
        limit: postsPayload.limit || state.postsLimit,
        offset: postsPayload.offset || 0
      };
      state.sqliteCharts = charts;
      state.filteredPosts = state.posts;
      state.filteredComments = state.comments;
      populateEmojiFilter();
      renderAll();
    }

    function showLoadError(error) {
      state.fileName = '';
      el.selectedFileName.textContent = t('noFileSelected');
      resetState();
      el.tableStatus.textContent = `${t('error')}: ${error.message}`;
      el.tableStatus.classList.add('error');
    }

    async function loadLocalExports() {
      try {
        const sortMode = encodeURIComponent(el.localExportSort.value || 'date');
        const response = await fetch(`/api/exports?sort=${sortMode}`, { cache: 'no-store' });

        if (!response.ok) {
          throw new Error(t('localExportLoadFailed'));
        }

        state.localExports = await response.json();
        renderLocalExports();
      } catch (_error) {
        state.localExports = [];
        renderLocalExports();
        el.localExportStatus.textContent = t('localExportsStaticMode');
      }
    }

    function renderLocalExports() {
      const exports = [...state.localExports];
      const sortMode = el.localExportSort.value;

      exports.sort((a, b) => {
        if (sortMode === 'channel') {
          const channelCompare = String(a.channel || '').localeCompare(String(b.channel || ''), undefined, { sensitivity: 'base' });

          if (channelCompare !== 0) {
            return channelCompare;
          }
        }

        return String(b.modified_at || '').localeCompare(String(a.modified_at || ''));
      });

      if (!exports.length) {
        el.localExportSelect.innerHTML = `<option value="">${escapeHtml(t('noLocalExports'))}</option>`;
        el.openLocalExport.disabled = true;
        el.localExportStatus.textContent = t('noLocalExports');
        renderGlobalSearchChannels();
        return;
      }

      el.localExportSelect.innerHTML = exports.map((item) => {
        const label = formatLocalExportLabel(item);
        return `<option value="${escapeAttribute(item.file)}">${escapeHtml(label)}</option>`;
      }).join('');
      el.openLocalExport.disabled = false;
      el.localExportStatus.textContent = `${t('localExportsLoaded')}: ${formatNumber(exports.length)}`;
      renderGlobalSearchChannels();
    }

    function formatLocalExportLabel(item) {
      const parts = [
        item.channel || '-',
        item.file,
        formatFileSize(item.size_bytes)
      ];

      if (item.posts_count !== undefined && item.comments_count !== undefined) {
        parts.push(`${formatNumber(item.posts_count)} ${t('posts')}, ${formatNumber(item.comments_count)} ${t('comments')}`);
      }

      return parts.filter(Boolean).join(' - ');
    }

    function renderGlobalSearchChannels() {
      const channels = Array.from(new Set(
        state.localExports
          .map((item) => item.channel)
          .filter(Boolean)
      )).sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
      const current = el.globalSearchChannel.value;
      el.globalSearchChannel.innerHTML = `<option value="">${escapeHtml(t('all'))}</option>` + channels
        .map((channel) => `<option value="${escapeAttribute(channel)}">${escapeHtml(channel)}</option>`)
        .join('');

      if (channels.includes(current)) {
        el.globalSearchChannel.value = current;
      }
    }

    async function openSelectedLocalExport() {
      const fileName = el.localExportSelect.value;

      if (!fileName) {
        return;
      }

      el.openLocalExport.disabled = true;
      el.localExportStatus.textContent = t('loadingExports');

      try {
        const summaryResponse = await fetch(`/api/export/${encodeURIComponent(fileName)}/summary`, { cache: 'no-store' });
        const summary = await summaryResponse.json();

        if (!summaryResponse.ok || summary.ok === false) {
          throw new Error(summary.error || t('localExportLoadFailed'));
        }

        const charts = await loadExportCharts(fileName);
        const posts = await loadExportPosts(fileName, getFilters(), 0);
        loadServerExportData(fileName, summary, charts, posts);
        el.localExportStatus.textContent = [
          summary.channel,
          `${formatNumber(summary.posts_count)} ${t('posts')}`,
          `${formatNumber(summary.comments_count)} ${t('comments')}`
        ].filter(Boolean).join(' - ');
      } catch (error) {
        el.localExportStatus.textContent = `${t('error')}: ${error.message}`;
        showLoadError(error);
      } finally {
        el.openLocalExport.disabled = !state.localExports.length;
      }
    }

    async function loadExportCharts(fileName) {
      try {
        const response = await fetch(`/api/export/${encodeURIComponent(fileName)}/charts`, { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok || data.ok === false) {
          return null;
        }

        return data;
      } catch (_error) {
        return null;
      }
    }

    async function loadExportPosts(fileName, filters, offset = 0) {
      const params = buildFilterParams(filters);
      params.set('limit', String(state.postsLimit));
      params.set('offset', String(offset));

      const response = await fetch(`/api/export/${encodeURIComponent(fileName)}/posts?${params.toString()}`, { cache: 'no-store' });
      const data = await response.json();

      if (!response.ok || data.ok === false) {
        throw new Error(data.error || t('localExportLoadFailed'));
      }

      return data;
    }

    async function loadFilteredSummary(fileName, filters) {
      const params = buildFilterParams(filters);
      const response = await fetch(`/api/export/${encodeURIComponent(fileName)}/filtered-summary?${params.toString()}`, { cache: 'no-store' });
      const data = await response.json();

      if (!response.ok || data.ok === false) {
        throw new Error(data.error || t('localExportLoadFailed'));
      }

      return data;
    }

    function buildFilterParams(filters) {
      const params = new URLSearchParams();

      if (filters.search) {
        params.set('q', filters.search);
      }

      if (filters.userId || filters.username) {
        params.set('user', filters.userId || filters.username);
      }

      if (filters.dateFrom) {
        params.set('from', filters.dateFrom);
      }

      if (filters.dateTo) {
        params.set('to', filters.dateTo);
      }

      if (filters.emoji) {
        params.set('emoji', filters.emoji);
      }

      if (filters.onlyMedia) {
        params.set('media', '1');
      }

      if (filters.onlyReplies) {
        params.set('replies', '1');
      }

      return params;
    }

    async function loadExportPost(fileName, postId) {
      const response = await fetch(`/api/export/${encodeURIComponent(fileName)}/post/${encodeURIComponent(postId)}`, { cache: 'no-store' });
      const data = await response.json();

      if (!response.ok || data.ok === false) {
        throw new Error(data.error || t('localExportLoadFailed'));
      }

      return data.post;
    }

    async function runGlobalSearch() {
      const query = el.globalSearchQuery.value.trim();

      if (!query) {
        el.globalSearchStatus.textContent = t('globalSearchReady');
        el.globalSearchBody.innerHTML = `<tr><td colspan="6" class="empty">${escapeHtml(t('globalSearchReady'))}</td></tr>`;
        return;
      }

      const params = new URLSearchParams({
        q: query,
        limit: String(Number(el.globalSearchLimit.value) || 50)
      });

      if (el.globalSearchChannel.value) {
        params.set('channel', el.globalSearchChannel.value);
      }

      if (el.globalSearchUser.value.trim()) {
        params.set('user', el.globalSearchUser.value.trim());
      }

      if (el.globalSearchDateFrom.value) {
        params.set('from', el.globalSearchDateFrom.value);
      }

      if (el.globalSearchDateTo.value) {
        params.set('to', el.globalSearchDateTo.value);
      }

      el.runGlobalSearch.disabled = true;
      el.globalSearchStatus.classList.remove('error');
      el.globalSearchStatus.textContent = t('globalSearchRunning');

      try {
        const response = await fetch(`/api/search?${params.toString()}`, { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('globalSearchFailed'));
        }

        state.globalSearchResults = data.results || [];
        renderGlobalSearchResults(data);
      } catch (error) {
        state.globalSearchResults = [];
        el.globalSearchStatus.textContent = `${t('error')}: ${error.message}`;
        el.globalSearchStatus.classList.add('error');
        el.globalSearchBody.innerHTML = `<tr><td colspan="6" class="empty error">${escapeHtml(t('globalSearchFailed'))}</td></tr>`;
      } finally {
        el.runGlobalSearch.disabled = false;
      }
    }

    function renderGlobalSearchResults(data) {
      const results = data.results || [];

      if (!results.length) {
        el.globalSearchStatus.textContent = t('globalSearchNoResults');
        el.globalSearchBody.innerHTML = `<tr><td colspan="6" class="empty">${escapeHtml(t('globalSearchNoResults'))}</td></tr>`;
        return;
      }

      el.globalSearchStatus.textContent = `${formatNumber(results.length)} ${t('rows')} | indexed: ${formatNumber(data.indexed_count || 0)}`;
      el.globalSearchBody.innerHTML = results.map((item) => {
        const user = formatSearchUser(item);
        const text = item.snippet ? renderSearchSnippet(item.snippet) : escapeHtml(item.comment_text || t('noText'));
        const links = [
          renderTelegramLink(item.post_link, `Post ${item.post_id || '-'}`),
          renderTelegramLink(item.comment_link, t('openComment'))
        ].filter(Boolean).join(' ');

        return `
          <tr>
            <td>${escapeHtml(item.channel_key || '-')}</td>
            <td>${escapeHtml(item.file_name || '-')}</td>
            <td>${escapeHtml(formatDate(item.comment_date) || '-')}</td>
            <td>${escapeHtml(user)}</td>
            <td><div class="global-search-comment">${text}</div></td>
            <td>${links || '-'}</td>
          </tr>
        `;
      }).join('');
    }

    function formatSearchUser(item) {
      const name = [item.first_name, item.last_name].filter(Boolean).join(' ').trim();
      const username = item.username ? `@${item.username}` : '';
      return [name, username].filter(Boolean).join(' ') || '-';
    }

    function renderSearchSnippet(snippet) {
      return escapeHtml(snippet)
        .replace(/&lt;mark&gt;/g, '<mark>')
        .replace(/&lt;\/mark&gt;/g, '</mark>');
    }

    function initTheme() {
      const savedTheme = localStorage.getItem('tg-dashboard-theme');
      const initialTheme = savedTheme === 'dark' ? 'dark' : 'light';
      applyTheme(initialTheme);
    }

    function toggleTheme() {
      const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      localStorage.setItem('tg-dashboard-theme', nextTheme);
    }

    function applyTheme(theme) {
      const isDark = theme === 'dark';
      document.body.dataset.theme = isDark ? 'dark' : 'light';
      el.themeToggle.textContent = isDark ? t('lightTheme') : t('nightTheme');
      el.themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }

    function initLanguage() {
      const savedLanguage = localStorage.getItem('tg-dashboard-language');
      const initialLanguage = translations[savedLanguage] ? savedLanguage : 'ru';
      setLanguage(initialLanguage, false);
    }

    function setLanguage(language, persist) {
      state.language = translations[language] ? language : 'ru';
      el.languageSelect.value = state.language;

      if (persist) {
        localStorage.setItem('tg-dashboard-language', state.language);
      }

      applyLanguage();
    }

    function t(key) {
      return (translations[state.language] && translations[state.language][key])
        || translations.ru[key]
        || key;
    }

    function applyLanguage() {
      document.documentElement.lang = state.language === 'zh' ? 'zh' : state.language;

      document.querySelectorAll('[data-i18n]').forEach((node) => {
        node.textContent = t(node.dataset.i18n);
      });

      document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
        node.setAttribute('placeholder', t(node.dataset.i18nPlaceholder));
      });

      applyTheme(document.body.dataset.theme === 'dark' ? 'dark' : 'light');

      if (!state.fileName) {
        el.selectedFileName.textContent = t('noFileSelected');
        el.tableStatus.textContent = t('chooseJson');
        el.daysStatus.textContent = t('noData');
        el.usersStatus.textContent = t('noData');
        el.emojiStatus.textContent = t('noData');
        el.postsStatus.textContent = t('noData');
      } else {
        el.selectedFileName.textContent = state.fileName;
      }

      if (!el.exportProgress.dataset.touched) {
        el.exportProgress.textContent = t('exportNotStarted');
      }

      renderAll();
      populateEmojiFilter();
      renderLocalExports();
      updateSchedulerControls();
      updateWatchControls();
      updateModeControls();
    }

    function parseExport(rawPosts) {
      resetState();
      state.rawPosts = rawPosts;
      state.posts = rawPosts.map(normalizePost);
      state.comments = state.posts.flatMap((post) => post.comments);
      buildUsers();
    }

    function normalizePost(post) {
      const comments = Array.isArray(post.comments) ? post.comments : [];
      const normalizedPost = {
        id: String(post.post_id ?? ''),
        date: post.post_date || '',
        text: post.post_text || '',
        views: post.post_views ?? '',
        forwards: post.post_forwards ?? '',
        link: post.post_link || '',
        mediaPath: post.post_media || '',
        reactions: Array.isArray(post.post_reactions) ? post.post_reactions : [],
        commentsCount: Number(post.comments_count ?? comments.length) || 0,
        hasMedia: detectMedia(post),
        raw: post,
        comments: []
      };

      normalizedPost.comments = comments.map((comment) => normalizeComment(comment, normalizedPost));
      return normalizedPost;
    }

    function normalizeComment(comment, post) {
      const user = comment.user || null;

      return {
        id: String(comment.comment_id ?? ''),
        date: comment.comment_date || '',
        text: comment.comment_text || '',
        link: comment.comment_link || '',
        mediaPath: comment.comment_media || '',
        replyTo: comment.reply_to_msg_id == null ? '' : String(comment.reply_to_msg_id),
        reactions: Array.isArray(comment.comment_reactions) ? comment.comment_reactions : [],
        user,
        userId: user && user.user_id != null ? String(user.user_id) : '',
        username: user && user.username ? String(user.username) : '',
        fullName: formatUserName(user),
        postId: post.id,
        postDate: post.date,
        postText: post.text,
        postHasMedia: post.hasMedia,
        hasMedia: Boolean(comment.comment_media || comment.media || comment.photo || comment.video || comment.document),
        raw: comment
      };
    }

    function buildUsers() {
      state.users = new Map();

      for (const comment of state.comments) {
        if (!comment.userId) {
          continue;
        }

        const current = state.users.get(comment.userId) || {
          id: comment.userId,
          username: comment.username,
          fullName: comment.fullName,
          user: comment.user,
          comments: []
        };

        current.username = current.username || comment.username;
        current.fullName = current.fullName || comment.fullName;
        current.comments.push(comment);
        state.users.set(comment.userId, current);
      }
    }

    async function applyFilters() {
      const filters = getFilters();

      if (state.serverBacked) {
        await applyServerFilters(filters);
        return;
      }

      state.filteredComments = state.comments.filter((comment) => commentMatchesFilters(comment, filters));
      const allowedPostIds = new Set(state.filteredComments.map((comment) => comment.postId));

      state.filteredPosts = state.posts.filter((post) => {
        const postTextMatch = !filters.search || [
          post.id,
          post.text,
          post.date
        ].join(' ').toLowerCase().includes(filters.search);

        const postDateMatch = dateInRange(post.date, filters.dateFrom, filters.dateTo);
        const postEmojiMatch = !filters.emoji || post.reactions.some((reaction) => reaction.emoji === filters.emoji);
        const postMediaMatch = !filters.onlyMedia || post.hasMedia;

        if (filters.userId || filters.username || filters.onlyReplies) {
          return allowedPostIds.has(post.id);
        }

        return postTextMatch && postDateMatch && postEmojiMatch && postMediaMatch;
      });

      renderAll();
    }

    async function applyServerFilters(filters) {
      if (!state.fileName) {
        renderAll();
        return;
      }

      try {
        const [payload, summary] = await Promise.all([
          loadExportPosts(state.fileName, filters, 0),
          loadFilteredSummary(state.fileName, filters)
        ]);
        state.serverPostsMeta = {
          total: payload.total || 0,
          limit: payload.limit || state.postsLimit,
          offset: payload.offset || 0
        };
        state.serverFilteredSummary = summary;
        state.expandedPostId = null;
        state.posts = (payload.posts || []).map(normalizePost);
        state.comments = state.posts.flatMap((post) => post.comments);
        buildUsers();
        state.filteredPosts = state.posts;
        state.filteredComments = state.comments;
        renderAll();
      } catch (error) {
        el.tableStatus.textContent = `${t('error')}: ${error.message}`;
        el.tableStatus.classList.add('error');
      }
    }

    function getFilters() {
      return {
        search: el.searchText.value.trim().toLowerCase(),
        userId: el.filterUserId.value.trim().toLowerCase(),
        username: el.filterUsername.value.trim().toLowerCase().replace(/^@/, ''),
        dateFrom: el.filterDateFrom.value,
        dateTo: el.filterDateTo.value,
        emoji: el.filterEmoji.value,
        onlyMedia: el.filterMedia.checked,
        onlyReplies: el.filterReplies.checked
      };
    }

    function commentMatchesFilters(comment, filters) {
      const searchText = [
        comment.id,
        comment.text,
        comment.postId,
        comment.postText,
        comment.fullName,
        comment.username,
        comment.userId
      ].join(' ').toLowerCase();

      if (filters.search && !searchText.includes(filters.search)) {
        return false;
      }

      if (filters.userId && !comment.userId.toLowerCase().includes(filters.userId)) {
        return false;
      }

      if (filters.username && !comment.username.toLowerCase().includes(filters.username)) {
        return false;
      }

      if (!dateInRange(comment.date || comment.postDate, filters.dateFrom, filters.dateTo)) {
        return false;
      }

      if (filters.emoji && !comment.reactions.some((reaction) => reaction.emoji === filters.emoji)) {
        const post = state.posts.find((item) => item.id === comment.postId);
        if (!post || !post.reactions.some((reaction) => reaction.emoji === filters.emoji)) {
          return false;
        }
      }

      if (filters.onlyMedia && !comment.postHasMedia && !comment.hasMedia) {
        return false;
      }

      if (filters.onlyReplies && !isReply(comment)) {
        return false;
      }

      return true;
    }

    function renderAll() {
      renderSummary();
      renderCharts();
      renderPostsTable();
    }

    function renderSummary() {
      const serverSummary = state.serverBacked
        ? (state.serverFilteredSummary || state.serverSummary)
        : null;

      if (serverSummary) {
        el.metricFile.textContent = state.fileName || '-';
        el.metricPosts.textContent = formatNumber(serverSummary.posts_count);
        el.metricComments.textContent = formatNumber(serverSummary.comments_count);
        el.metricUsers.textContent = formatNumber(serverSummary.unique_users_count);
        el.metricReactions.textContent = formatNumber(serverSummary.reactions_count);
        return;
      }

      const filteredUserIds = new Set(state.filteredComments.map((comment) => comment.userId).filter(Boolean));
      el.metricFile.textContent = state.fileName || '-';
      el.metricPosts.textContent = formatNumber(state.serverBacked && state.serverPostsMeta ? state.serverPostsMeta.total : state.filteredPosts.length);
      el.metricComments.textContent = formatNumber(state.filteredComments.length);
      el.metricUsers.textContent = formatNumber(filteredUserIds.size);
      el.metricReactions.textContent = formatNumber(countReactions(state.filteredPosts, state.filteredComments));
    }

    function runPeriodCompare() {
      const from = el.compareFrom.value;
      const to = el.compareTo.value;

      if (!from || !to) {
        el.compareStatus.textContent = t('compareChooseDates');
        return;
      }

      const result = comparePeriods(state.comments, from, to);

      if (!result.ok) {
        el.compareStatus.textContent = result.error;
        return;
      }

      renderCompareResults(result);
    }

    function comparePeriods(comments, from, to) {
      const currentStart = new Date(`${from}T00:00:00`);
      const currentEnd = new Date(`${to}T00:00:00`);

      if (!comments.length) {
        return { ok: false, error: t('compareNoData') };
      }

      if (Number.isNaN(currentStart.getTime()) || Number.isNaN(currentEnd.getTime()) || currentEnd <= currentStart) {
        return { ok: false, error: t('compareInvalidPeriod') };
      }

      const duration = currentEnd.getTime() - currentStart.getTime();
      const previousStart = new Date(currentStart.getTime() - duration);
      const previousEnd = currentStart;
      const current = collectCompareMetrics(comments, currentStart, currentEnd);
      const previous = collectCompareMetrics(comments, previousStart, previousEnd);

      return {
        ok: true,
        currentPeriod: { from, to },
        previousPeriod: {
          from: formatInputDate(previousStart),
          to: formatInputDate(previousEnd)
        },
        metrics: {
          comments: buildCompareMetric(current.comments, previous.comments),
          users: buildCompareMetric(current.users, previous.users),
          reactions: buildCompareMetric(current.reactions, previous.reactions)
        }
      };
    }

    function collectCompareMetrics(comments, start, end) {
      const users = new Set();
      let reactions = 0;
      let count = 0;

      for (const comment of comments) {
        const timestamp = getTimestamp(comment.date);

        if (!timestamp || timestamp < start.getTime() || timestamp >= end.getTime()) {
          continue;
        }

        count += 1;
        reactions += sumReactions(comment.reactions);

        if (comment.userId) {
          users.add(comment.userId);
        }
      }

      return {
        comments: count,
        users: users.size,
        reactions
      };
    }

    function buildCompareMetric(current, previous) {
      const delta = current - previous;

      return {
        current,
        previous,
        delta,
        percent: previous ? (delta / previous) * 100 : null
      };
    }

    function renderCompareResults(result) {
      const rows = [
        ['compareComments', result.metrics.comments],
        ['compareUsers', result.metrics.users],
        ['compareReactions', result.metrics.reactions]
      ];

      el.compareStatus.textContent = `${result.currentPeriod.from} - ${result.currentPeriod.to} / ${result.previousPeriod.from} - ${result.previousPeriod.to}`;
      el.compareResults.innerHTML = `
        <div class="compare-row header">
          <span>Metric</span>
          <span>${escapeHtml(t('compareCurrent'))}</span>
          <span>${escapeHtml(t('comparePrevious'))}</span>
          <span>${escapeHtml(t('compareDelta'))}</span>
          <span>${escapeHtml(t('comparePercent'))}</span>
        </div>
        ${rows.map(([labelKey, metric]) => renderCompareRow(t(labelKey), metric)).join('')}
      `;
    }

    function renderCompareRow(label, metric) {
      const deltaClass = metric.delta > 0 ? 'positive' : metric.delta < 0 ? 'negative' : '';
      const delta = metric.delta > 0 ? `+${formatNumber(metric.delta)}` : formatNumber(metric.delta);
      const percent = metric.percent === null
        ? '-'
        : `${metric.percent > 0 ? '+' : ''}${metric.percent.toFixed(1)}%`;

      return `
        <div class="compare-row">
          <strong>${escapeHtml(label)}</strong>
          <span class="compare-value">${formatNumber(metric.current)}</span>
          <span class="compare-value">${formatNumber(metric.previous)}</span>
          <span class="compare-value compare-delta ${deltaClass}">${escapeHtml(delta)}</span>
          <span class="compare-value compare-delta ${deltaClass}">${escapeHtml(percent)}</span>
        </div>
      `;
    }

    function renderCharts() {
      if (canUseSqliteCharts()) {
        renderSqliteCharts(state.sqliteCharts);
        return;
      }

      const byDay = countBy(state.filteredComments, (comment) => formatDay(comment.date));
      const topUsers = Array.from(groupCommentsByUser(state.filteredComments).values())
        .map((user) => ({ label: user.fullName, value: user.comments.length, userId: user.id }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 10);
      const topEmoji = getTopEmoji(state.filteredPosts, state.filteredComments).slice(0, 10);
      const topPosts = state.filteredPosts
        .map((post) => ({ label: `Post ${post.id}`, value: post.comments.filter((comment) => state.filteredComments.includes(comment)).length, postId: post.id }))
        .filter((item) => item.value > 0)
        .sort((a, b) => b.value - a.value)
        .slice(0, 10);

      renderBarChart(el.commentsByDayChart, Object.entries(byDay).map(([label, value]) => ({ label, value })), el.daysStatus);
      renderBarChart(el.topUsersChart, topUsers, el.usersStatus, (item) => openUserDrawer(item.userId));
      renderBarChart(el.topEmojiChart, topEmoji, el.emojiStatus);
      renderBarChart(el.topPostsChart, topPosts, el.postsStatus, async (item) => {
        state.expandedPostId = item.postId;
        if (state.serverBacked) {
          await ensureServerPostLoaded(String(item.postId || ''));
        }
        setTab('posts');
        renderPostsTable();
      });
      renderActivityHeatmap(state.filteredComments);
    }

    function canUseSqliteCharts() {
      return Boolean(state.sqliteCharts && !hasActiveFilters() && state.filteredComments.length === state.comments.length);
    }

    function hasActiveFilters() {
      const filters = getFilters();
      return Boolean(
        filters.search
        || filters.userId
        || filters.username
        || filters.dateFrom
        || filters.dateTo
        || filters.emoji
        || filters.onlyMedia
        || filters.onlyReplies
      );
    }

    function renderSqliteCharts(charts) {
      renderBarChart(el.commentsByDayChart, charts.comments_by_day || [], el.daysStatus);
      renderBarChart(el.topUsersChart, charts.top_users || [], el.usersStatus, (item) => openUserDrawer(String(item.userId || '')));
      renderBarChart(el.topEmojiChart, charts.top_reactions || [], el.emojiStatus);
      renderBarChart(el.topPostsChart, charts.top_posts_by_comments || [], el.postsStatus, async (item) => {
        state.expandedPostId = String(item.postId || '');
        await ensureServerPostLoaded(String(item.postId || ''));
        setTab('posts');
        renderPostsTable();
      });
      renderActivityHeatmapMatrix(charts.activity_heatmap || [], totalHeatmapComments(charts.activity_heatmap || []));
    }

    function renderBarChart(container, data, statusElement, onClick) {
      if (!data.length) {
        container.innerHTML = `<div class="empty">${escapeHtml(t('noData'))}</div>`;
        statusElement.textContent = '0';
        return;
      }

      const max = Math.max(...data.map((item) => item.value), 1);
      statusElement.textContent = `${formatNumber(data.length)} ${t('rows')}`;
      container.innerHTML = data.map((item) => {
        const width = Math.max(3, (item.value / max) * 100);
        const buttonAttrs = onClick ? `type="button" data-chart-label="${escapeAttribute(item.label)}"` : '';
        const label = onClick
          ? `<button class="user-link chart-action" ${buttonAttrs}>${escapeHtml(item.label)}</button>`
          : `<span>${escapeHtml(item.label)}</span>`;

        return `
          <div class="bar-row">
            <div class="bar-label">${label}</div>
            <div class="bar-track"><div class="bar-fill" style="width: ${width}%"></div></div>
            <div class="bar-value">${formatNumber(item.value)}</div>
          </div>
        `;
      }).join('');

      if (onClick) {
        container.querySelectorAll('.chart-action').forEach((button, index) => {
          button.addEventListener('click', () => onClick(data[index]));
        });
      }
    }

    function renderActivityHeatmap(comments) {
      const matrix = buildActivityHeatmap(comments);
      renderActivityHeatmapMatrix(matrix, comments.length);
    }

    function renderActivityHeatmapMatrix(matrix, commentsCount) {
      const normalizedMatrix = normalizeHeatmapMatrix(matrix);
      const max = normalizedMatrix.reduce((outerMax, row) => Math.max(outerMax, ...row), 0);

      if (!max) {
        el.activityHeatmap.innerHTML = `<div class="empty">${escapeHtml(t('noData'))}</div>`;
        el.heatmapStatus.textContent = '0';
        return;
      }

      const days = t('weekdayShort');
      const hourHeaders = Array.from({ length: 24 }, (_, hour) => `<div class="heatmap-hour">${hour}</div>`).join('');
      const rows = normalizedMatrix.map((row, dayIndex) => `
        <div class="heatmap-day">${escapeHtml(days[dayIndex] || String(dayIndex + 1))}</div>
        ${row.map((value, hour) => {
          const intensity = value / max;
          const label = `${days[dayIndex] || ''} ${hour}:00 - ${formatNumber(value)}`;
          return `
            <div
              class="heatmap-cell"
              style="--heat: ${intensity.toFixed(3)}"
              title="${escapeAttribute(label)}"
              aria-label="${escapeAttribute(label)}"
            >${value ? escapeHtml(value) : ''}</div>
          `;
        }).join('')}
      `).join('');

      el.heatmapStatus.textContent = `${formatNumber(commentsCount)} ${t('comments')}`;
      el.activityHeatmap.innerHTML = `
        <div class="heatmap-grid">
          <div class="heatmap-corner">${escapeHtml(t('heatmapHour'))}</div>
          ${hourHeaders}
          ${rows}
        </div>
      `;
    }

    function totalHeatmapComments(matrix) {
      return normalizeHeatmapMatrix(matrix).reduce((total, row) => total + row.reduce((sum, value) => sum + (Number(value) || 0), 0), 0);
    }

    function normalizeHeatmapMatrix(matrix) {
      return Array.from({ length: 7 }, (_, dayIndex) => {
        const row = Array.isArray(matrix[dayIndex]) ? matrix[dayIndex] : [];
        return Array.from({ length: 24 }, (_item, hour) => Number(row[hour]) || 0);
      });
    }

    function buildActivityHeatmap(comments) {
      const matrix = Array.from({ length: 7 }, () => Array(24).fill(0));

      for (const comment of comments) {
        const date = new Date(comment.date);

        if (Number.isNaN(date.getTime())) {
          continue;
        }

        const dayIndex = (date.getDay() + 6) % 7;
        const hour = date.getHours();
        matrix[dayIndex][hour] += 1;
      }

      return matrix;
    }

    function renderPostsTable() {
      el.tableStatus.classList.remove('error');
      if (!state.fileName) {
        el.tableStatus.textContent = t('chooseJson');
      } else if (state.serverBacked && state.serverPostsMeta) {
        const shown = Math.min(state.serverPostsMeta.offset + state.filteredPosts.length, state.serverPostsMeta.total);
        el.tableStatus.textContent = `${formatNumber(shown)} / ${formatNumber(state.serverPostsMeta.total)} ${t('posts')}`;
      } else {
        el.tableStatus.textContent = `${formatNumber(state.filteredPosts.length)} ${t('posts')}`;
      }

      if (!state.filteredPosts.length) {
        const emptyMessage = state.fileName ? t('noPostsForFilters') : t('noLoadedData');
        el.postsBody.innerHTML = `<tr><td colspan="6" class="empty">${escapeHtml(emptyMessage)}</td></tr>`;
        return;
      }

      el.postsBody.innerHTML = state.filteredPosts.map((post) => {
        const filteredComments = post.comments.filter((comment) => state.filteredComments.includes(comment));
        const isExpanded = state.expandedPostId === post.id;
        const reactionsCount = sumReactions(post.reactions);
        const commentsCount = state.serverBacked ? post.commentsCount : filteredComments.length;

        return `
          <tr class="post-row ${isExpanded ? 'expanded' : ''}" data-post-id="${escapeAttribute(post.id)}" tabindex="0" aria-expanded="${isExpanded ? 'true' : 'false'}">
            <td>
              <span class="post-title">Post ${escapeHtml(post.id)}</span>
              <span class="row-action">${isExpanded ? escapeHtml(t('collapse')) : escapeHtml(t('expand'))}</span>
              ${renderTelegramLink(post.link, t('openInTg'))}
              ${renderMedia(post.mediaPath)}
              <div class="text-preview">${escapeHtml(post.text || t('noText'))}</div>
            </td>
            <td>${escapeHtml(formatDate(post.date))}</td>
            <td>${formatNumber(post.views || 0)}</td>
            <td>${formatNumber(commentsCount)}</td>
            <td>${formatReactionList(post.reactions)}</td>
            <td>${post.hasMedia ? '<span class="pill">media</span>' : '-'}</td>
          </tr>
          ${isExpanded ? renderPostDetail(post, filteredComments) : ''}
        `;
      }).join('');
    }

    function renderPostDetail(post, comments) {
      return `
        <tr>
          <td colspan="6">
            <div class="post-detail">
              <div class="post-full-text">${escapeHtml(post.text || t('noText'))}</div>
              ${renderMedia(post.mediaPath)}
              <div>
                <span class="pill">post ${escapeHtml(post.id)}</span>
                <span class="pill">${escapeHtml(formatDate(post.date))}</span>
                <span class="pill">${formatNumber(post.views || 0)} ${escapeHtml(t('viewsPill'))}</span>
                <span class="pill">${formatNumber(comments.length)} ${escapeHtml(t('commentsPill'))}</span>
                ${renderTelegramLink(post.link, t('openInTg'))}
              </div>
              <div class="comment-tree">
                ${renderCommentTree(comments)}
              </div>
            </div>
          </td>
        </tr>
      `;
    }

    function renderCommentTree(comments) {
      if (!comments.length) {
        return `<div class="empty">${escapeHtml(t('noComments'))}</div>`;
      }

      const byId = new Map(comments.map((comment) => [comment.id, { ...comment, children: [] }]));
      const roots = [];

      for (const node of byId.values()) {
        const parent = byId.get(node.replyTo);

        if (parent && parent.id !== node.id) {
          parent.children.push(node);
        } else {
          roots.push(node);
        }
      }

      const sortByDate = (a, b) => getTimestamp(a.date) - getTimestamp(b.date);
      roots.sort(sortByDate);
      byId.forEach((node) => node.children.sort(sortByDate));

      return roots.map((node) => renderCommentNode(node, 0)).join('');
    }

    function renderCommentNode(comment, depth) {
      const depthClass = `depth-${Math.min(depth, 4)}`;
      const userButton = comment.userId
        ? `<button class="user-link" type="button" data-user-id="${escapeAttribute(comment.userId)}">${escapeHtml(comment.fullName)}</button>`
        : '<span>Unknown user</span>';
      const replyLabel = comment.replyTo ? `<span class="pill">reply to ${escapeHtml(comment.replyTo)}</span>` : '';

      return `
        <div class="comment-node ${depthClass}">
          <div class="comment-meta">
            ${userButton}
            <span>${escapeHtml(formatDate(comment.date))}</span>
            <span class="pill">comment ${escapeHtml(comment.id)}</span>
            ${replyLabel}
            ${formatReactionList(comment.reactions)}
            ${renderTelegramLink(comment.link, t('openComment'))}
          </div>
          ${renderMedia(comment.mediaPath)}
          <div class="comment-text">${escapeHtml(comment.text || t('noText'))}</div>
        </div>
        ${comment.children.map((child) => renderCommentNode(child, depth + 1)).join('')}
      `;
    }

    function handlePostsClick(event) {
      const userButton = event.target.closest('[data-user-id]');
      const postRow = event.target.closest('.post-row');

      if (userButton) {
        openUserDrawer(userButton.dataset.userId);
        return;
      }

      if (!postRow || event.target.closest('a, button, input, select, textarea')) {
        return;
      }

      togglePostRow(postRow.dataset.postId);
    }

    function handlePostsKeydown(event) {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      const postRow = event.target.closest('.post-row');

      if (!postRow) {
        return;
      }

      event.preventDefault();
      togglePostRow(postRow.dataset.postId);
    }

    async function togglePostRow(postId) {
      const shouldExpand = state.expandedPostId !== postId;
      state.expandedPostId = shouldExpand ? postId : null;

      if (shouldExpand && state.serverBacked) {
        await ensureServerPostLoaded(postId);
      }

      renderPostsTable();
    }

    async function ensureServerPostLoaded(postId) {
      const current = state.posts.find((post) => post.id === postId);
      if (current && (current.comments.length || !current.commentsCount)) {
        return;
      }

      try {
        const rawPost = await loadExportPost(state.fileName, postId);
        const fullPost = normalizePost(rawPost);
        replacePost(fullPost);
      } catch (error) {
        el.tableStatus.textContent = `${t('error')}: ${error.message}`;
        el.tableStatus.classList.add('error');
      }
    }

    function replacePost(fullPost) {
      const replace = (post) => (post.id === fullPost.id ? fullPost : post);
      if (state.posts.some((post) => post.id === fullPost.id)) {
        state.posts = state.posts.map(replace);
      } else {
        state.posts = [fullPost, ...state.posts];
      }

      if (state.filteredPosts.some((post) => post.id === fullPost.id)) {
        state.filteredPosts = state.filteredPosts.map(replace);
      } else {
        state.filteredPosts = [fullPost, ...state.filteredPosts];
      }

      state.comments = state.posts.flatMap((post) => post.comments);
      state.filteredComments = state.comments;
      buildUsers();
    }

    function openUserDrawer(userId) {
      const user = groupCommentsByUser(state.comments).get(userId);

      if (!user) {
        return;
      }

      const comments = [...user.comments].sort((a, b) => getTimestamp(a.date) - getTimestamp(b.date));
      const first = comments[0];
      const last = comments[comments.length - 1];

      el.drawerUserName.textContent = user.fullName || 'User';
      el.drawerUserMeta.textContent = `Id: ${user.id}${user.username ? ` · @${user.username}` : ''}`;
      el.drawerBody.innerHTML = `
        <div class="user-stats">
          <div class="user-stat"><span>User</span><strong>${escapeHtml(user.fullName || '-')}</strong></div>
          <div class="user-stat"><span>Id</span><strong>${escapeHtml(user.id)}</strong></div>
          <div class="user-stat"><span>${escapeHtml(t('userComments'))}</span><strong>${formatNumber(comments.length)}</strong></div>
          <div class="user-stat"><span>Username</span><strong>${escapeHtml(user.username ? `@${user.username}` : '-')}</strong></div>
          <div class="user-stat"><span>${escapeHtml(t('firstComment'))}</span><strong>${escapeHtml(formatDate(first && first.date))}</strong></div>
          <div class="user-stat"><span>${escapeHtml(t('lastComment'))}</span><strong>${escapeHtml(formatDate(last && last.date))}</strong></div>
        </div>
        <div class="comment-tree">
          ${comments.map((comment) => `
            <div class="comment-node">
              <div class="comment-meta">
                <span>${escapeHtml(formatDate(comment.date))}</span>
                <button class="post-title" type="button" data-drawer-post-id="${escapeAttribute(comment.postId)}">Post ${escapeHtml(comment.postId)}</button>
                <span class="pill">comment ${escapeHtml(comment.id)}</span>
                ${renderTelegramLink(comment.link, t('openComment'))}
              </div>
              ${renderMedia(comment.mediaPath)}
              <div class="comment-text">${escapeHtml(comment.text || t('noText'))}</div>
            </div>
          `).join('')}
        </div>
      `;

      el.drawerBody.querySelectorAll('[data-drawer-post-id]').forEach((button) => {
        button.addEventListener('click', () => {
          state.expandedPostId = button.dataset.drawerPostId;
          closeUserDrawer();
          setTab('posts');
          renderPostsTable();
        });
      });

      el.drawerBackdrop.classList.add('open');
      el.userDrawer.classList.add('open');
    }

    function closeUserDrawer() {
      el.drawerBackdrop.classList.remove('open');
      el.userDrawer.classList.remove('open');
    }

    function setTab(tabName) {
      state.activeTab = tabName;
      el.tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.tab === tabName));
      el.dashboardView.classList.toggle('active', tabName === 'dashboard');
      el.postsView.classList.toggle('active', tabName === 'posts');
      el.globalSearchView.classList.toggle('active', tabName === 'globalSearch');
      el.exportView.classList.toggle('active', tabName === 'export');
    }

    const configFields = {
      API_ID: el.configApiId,
      API_HASH: el.configApiHash,
      CHANNEL: el.exportChannel,
      TELEGRAM_SESSION: el.configTelegramSession,
      OUTPUT_FILE: el.configOutputFile,
      POST_LIMIT: el.configPostLimit,
      INCREMENTAL_LOOKBACK_POSTS: el.configIncrementalLookbackPosts,
      POSTS_PAUSE_SECONDS: el.configPostsPauseSeconds,
      POSTS_PAUSE_AFTER_POSTS: el.configPostsPauseAfterPosts,
      POSTGRES_HOST: el.configPostgresHost,
      POSTGRES_PORT: el.configPostgresPort,
      POSTGRES_DB: el.configPostgresDb,
      POSTGRES_USER: el.configPostgresUser,
      POSTGRES_PASSWORD: el.configPostgresPassword,
      POSTGRES_TABLE: el.configPostgresTable,
      LLM_ENDPOINT: el.configLlmEndpoint,
      LLM_MODEL: el.configLlmModel
    };

    async function loadServerConfig() {
      try {
        const response = await fetch('/api/config', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        fillConfigForm(data);
      } catch (_error) {
        // Static file mode: API is not available.
      }
    }

    async function loadAppVersion() {
      try {
        const response = await fetch('/api/version', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();

        if (data.version) {
          el.appVersion.textContent = `v${data.version}`;
        }
      } catch (_error) {
        el.appVersion.textContent = 'v3.0.1';
      }
    }

    function fillConfigForm(config) {
      Object.entries(configFields).forEach(([key, input]) => {
        if (input && Object.prototype.hasOwnProperty.call(config, key)) {
          input.value = config[key] || '';
        }
      });
      [['API_HASH', el.configApiHash, 'clearApiHash'], ['POSTGRES_PASSWORD', el.configPostgresPassword, 'clearPostgresPassword']].forEach(([key, input, clearId]) => {
        input.value = '';
        input.placeholder = config[`${key}_SET`] ? t('secretSaved') : '';
        document.getElementById(clearId).checked = false;
      });
      updateModeControls();
    }

    function collectConfigForm() {
      const config = {};

      Object.entries(configFields).forEach(([key, input]) => {
        if (input) {
          config[key] = input.value.trim();
        }
      });

      config.clear_secrets = [];
      if (document.getElementById('clearApiHash').checked) config.clear_secrets.push('API_HASH');
      if (document.getElementById('clearPostgresPassword').checked) config.clear_secrets.push('POSTGRES_PASSWORD');
      return config;
    }

    async function saveConfig() {
      el.saveConfig.disabled = true;
      el.exportStatus.textContent = t('saveEnvProgress');

      try {
        const response = await fetch('/api/config', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json', 'X-TG-Request': 'dashboard'
          },
          body: JSON.stringify(collectConfigForm())
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('saveEnvFailed'));
        }

        fillConfigForm(data.config || {});
        el.exportStatus.textContent = t('envSaved');
      } catch (error) {
        el.exportStatus.textContent = `${t('error')}: ${error.message}`;
      } finally {
        el.saveConfig.disabled = false;
      }
    }

    function buildExportPayload() {
      return {
        channel: el.exportChannel.value.trim(),
        format: el.exportFormat.value,
        download_media: el.exportMedia.checked,
        anonymize: el.exportAnonymize.checked,
        incremental: el.exportIncremental.checked,
        config: collectConfigForm()
      };
    }

    async function startExport() {
      const payload = buildExportPayload();

      if (!payload.channel) {
        el.exportStatus.textContent = t('channelRequired');
        return;
      }

      el.startExport.disabled = true;
      el.exportStatus.textContent = t('starting');
      el.exportProgress.textContent = t('exportStarting');
      el.exportProgress.dataset.touched = 'true';

      try {
        const response = await fetch('/api/export/start', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json', 'X-TG-Request': 'dashboard'
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('exportStartFailed'));
        }

        pollExportStatus();
      } catch (error) {
        el.exportStatus.textContent = `${t('error')}: ${error.message}`;
        el.startExport.disabled = false;
      }
    }

    async function startScheduler() {
      const payload = {
        ...buildExportPayload(),
        interval_minutes: Number(el.schedulerInterval.value)
      };

      if (!payload.channel) {
        el.schedulerStatus.textContent = t('channelRequired');
        return;
      }

      if (!payload.interval_minutes || payload.interval_minutes < 1) {
        el.schedulerStatus.textContent = t('schedulerIntervalRequired');
        return;
      }

      updateSchedulerControls();
      el.schedulerStatus.textContent = t('schedulerStarting');

      try {
        const response = await fetch('/api/scheduler/start', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json', 'X-TG-Request': 'dashboard'
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('schedulerStartFailed'));
        }

        renderSchedulerStatus(data.scheduler || {});
        loadSchedulerHistory();
        pollExportStatus();
        pollSchedulerStatus();
      } catch (error) {
        el.schedulerStatus.textContent = `${t('error')}: ${error.message}`;
        updateSchedulerControls();
      }
    }

    async function stopScheduler() {
      el.stopScheduler.disabled = true;

      try {
        const response = await fetch('/api/scheduler/stop', {
          method: 'POST', headers: { 'X-TG-Request': 'dashboard' }
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('schedulerStopFailed'));
        }

        renderSchedulerStatus(data.scheduler || {});
      } catch (error) {
        el.schedulerStatus.textContent = `${t('error')}: ${error.message}`;
      } finally {
        updateSchedulerControls();
      }
    }

    async function pollSchedulerStatus() {
      try {
        const response = await fetch('/api/scheduler/status', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        renderSchedulerStatus(data);
        loadSchedulerHistory();

        if (data.enabled) {
          window.setTimeout(pollSchedulerStatus, 5000);
        }
      } catch (_error) {
        el.schedulerStatus.textContent = t('schedulerNotStarted');
      }
    }

    function renderSchedulerStatus(data) {
      const enabled = Boolean(data.enabled);
      const parts = [];

      el.resumeScheduler.hidden = enabled || !data.saved_settings;
      state.schedulerEnabled = enabled;

      if (!enabled) {
        el.schedulerStatus.textContent = data.recovery_error || (data.saved_settings ? `${t('schedulerRecovery')} ${data.saved_settings.channel} / ${data.saved_settings.interval_minutes} min` : t('schedulerNotStarted'));
        updateSchedulerControls();
        return;
      }

      if (data.interval_minutes) {
        el.schedulerInterval.value = data.interval_minutes;
        updateModeControls();
      }

      parts.push(`${t('schedulerRunning')}: ${data.channels || '-'}`);
      parts.push(`${t('nextRun')}: ${formatDateTimeValue(data.next_run_at)}`);

      if (data.last_run_at) {
        parts.push(`${t('lastRun')}: ${formatDateTimeValue(data.last_run_at)}`);
      }

      if (data.runs_skipped) {
        parts.push(`${t('skippedRuns')}: ${formatNumber(data.runs_skipped)}`);
      }

      if (data.last_error) {
        parts.push(`${t('error')}: ${data.last_error}`);
      }

      el.schedulerStatus.textContent = parts.join(' | ');
      updateSchedulerControls();
    }

    function updateSchedulerControls() {
      const enabled = state.schedulerEnabled;
      el.schedulerInterval.disabled = enabled;
      el.startScheduler.disabled = enabled;
      el.stopScheduler.disabled = !enabled;
    }

    async function loadSchedulerHistory() {
      el.schedulerHistoryList.textContent = t('loadingHistory');

      try {
        const response = await fetch('/api/scheduler/history?limit=50', { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('historyLoadFailed'));
        }

        state.schedulerRuns = data.runs || [];
        renderSchedulerHistory();
      } catch (error) {
        el.schedulerHistoryList.textContent = `${t('error')}: ${error.message}`;
      }
    }

    function renderSchedulerHistory() {
      if (!state.schedulerRuns.length) {
        el.schedulerHistoryList.innerHTML = `<div class="empty">${escapeHtml(t('noSchedulerRuns'))}</div>`;
        el.schedulerRunDetails.classList.remove('open');
        el.schedulerRunDetails.textContent = '';
        return;
      }

      el.schedulerHistoryList.innerHTML = state.schedulerRuns.map((run) => {
        const status = formatRunStatus(run.status);
        const finished = run.finished_at || run.started_at || run.created_at || '-';
        const result = formatRunResult(run);

        return `
          <button class="scheduler-run" type="button" data-run-id="${escapeAttribute(run.id)}">
            <span class="scheduler-run-status">${escapeHtml(status)}</span>
            <span class="scheduler-run-meta">${escapeHtml(run.channels || '-')}</span>
            <span class="scheduler-run-meta">${escapeHtml(finished)}</span>
            <span class="scheduler-run-meta">${escapeHtml(result)}</span>
          </button>
        `;
      }).join('');
    }

    async function handleSchedulerHistoryClick(event) {
      const button = event.target.closest('[data-run-id]');

      if (!button) {
        return;
      }

      const runId = button.dataset.runId;
      el.schedulerRunDetails.classList.add('open');
      el.schedulerRunDetails.textContent = t('loadingHistory');

      try {
        const response = await fetch(`/api/scheduler/history/${encodeURIComponent(runId)}`, { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('runDetailsLoadFailed'));
        }

        el.schedulerRunDetails.textContent = formatSchedulerRunDetails(data.run || {});
      } catch (error) {
        el.schedulerRunDetails.textContent = `${t('error')}: ${error.message}`;
      }
    }

    function formatRunStatus(status) {
      const labels = {
        QUEUED: t('runQueued'),
        RUNNING: t('runRunning'),
        SUCCESS: t('runSuccess'),
        PARTIAL: t('runPartial'),
        FAILED: t('runFailed'),
        SKIPPED: t('runSkipped'),
        INTERRUPTED: 'Interrupted (dashboard restarted)',
        CANCELLED: t('runCancelled')
      };

      return labels[status] || status || '-';
    }

    function formatRunResult(run) {
      if (run.status === 'SKIPPED') {
        return t('runSkipped');
      }

      const ok = Number(run.channels_ok) || 0;
      const failed = Number(run.channels_failed) || 0;

      if (ok || failed) {
        return `${ok}/${ok + failed}`;
      }

      return run.error && run.error.type ? run.error.type : '-';
    }

    function formatSchedulerRunDetails(run) {
      const error = run.error || {};
      const lines = run.lines || [];
      const details = [
        `ID: ${run.id || '-'}`,
        `Status: ${run.status || '-'}`,
        `Channels: ${run.channels || '-'}`,
        `Format: ${run.format || '-'}`,
        `Created: ${run.created_at || '-'}`,
        `Started: ${run.started_at || '-'}`,
        `Finished: ${run.finished_at || '-'}`,
        `Return code: ${run.returncode ?? '-'}`,
        `Channels OK: ${run.channels_ok ?? 0}`,
        `Channels failed: ${run.channels_failed ?? 0}`,
        `Completed: ${(run.completed_channels || []).join(', ') || '-'}`,
        `Failed: ${(run.failed_channels || []).join(', ') || '-'}`
      ];

      if (error.type || error.message) {
        details.push('');
        details.push(`Error type: ${error.type || '-'}`);

        if (error.wait_seconds !== undefined && error.wait_seconds !== null) {
          details.push(`Wait: ${error.wait_seconds} seconds`);
        }

        details.push(`Error message: ${error.message || '-'}`);
      }

      if (run.summary) {
        details.push('');
        details.push(`Summary: ${JSON.stringify(run.summary, null, 2)}`);
      }

      if (lines.length) {
        details.push('');
        details.push('Last log lines:');
        details.push(lines.slice(-40).join('\n'));
      }

      return details.join('\n');
    }

    async function startWatch() {
      const payload = {
        ...buildExportPayload(),
        poll_interval: Number(el.watchPollInterval.value),
        refresh_active_posts: Number(el.watchActivePosts.value)
      };

      if (!payload.channel) {
        el.watchStatus.textContent = t('channelRequired');
        return;
      }

      if (!payload.poll_interval || payload.poll_interval < 5) {
        el.watchStatus.textContent = t('watchPollRequired');
        return;
      }

      if (!payload.refresh_active_posts || payload.refresh_active_posts < 1) {
        el.watchStatus.textContent = t('watchActivePostsRequired');
        return;
      }

      updateWatchControls();
      el.watchStatus.textContent = t('watchStarting');

      try {
        const response = await fetch('/api/watch/start', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json', 'X-TG-Request': 'dashboard'
          },
          body: JSON.stringify(payload)
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('watchStartFailed'));
        }

        renderWatchStatus(data.watch || {});
        pollWatchStatus();
      } catch (error) {
        el.watchStatus.textContent = `${t('error')}: ${error.message}`;
        updateWatchControls();
      }
    }

    async function stopWatch() {
      el.stopWatch.disabled = true;

      try {
        const response = await fetch('/api/watch/stop', {
          method: 'POST', headers: { 'X-TG-Request': 'dashboard' }
        });
        const data = await response.json();

        if (!response.ok || !data.ok) {
          throw new Error(data.error || t('watchStopFailed'));
        }

        renderWatchStatus(data.watch || {});
      } catch (error) {
        el.watchStatus.textContent = `${t('error')}: ${error.message}`;
      } finally {
        updateWatchControls();
      }
    }

    async function pollWatchStatus() {
      try {
        const response = await fetch('/api/watch/status', { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        renderWatchStatus(data);

        if (data.running) {
          window.setTimeout(pollWatchStatus, 3000);
        }
      } catch (_error) {
        el.watchStatus.textContent = t('watchNotStarted');
      }
    }

    function renderWatchStatus(data) {
      const running = Boolean(data.running);
      const parts = [];

      state.watchEnabled = running;

      if (!running) {
        el.watchStatus.textContent = data.returncode === null || data.returncode === undefined
          ? t('watchNotStarted')
          : `${t('watchStopped')} (${data.returncode})`;
        updateWatchControls();
        return;
      }

      parts.push(`${t('watchRunning')}: ${data.channels || '-'}`);

      if ((data.updates || []).length) {
        const changedCount = data.updates.filter((item) => item.changed).length;
        parts.push(`${t('updatedPosts')}: ${formatNumber(changedCount)}`);
      }

      if (data.last_error) {
        parts.push(`${t('error')}: ${data.last_error}`);
      }

      el.watchStatus.textContent = parts.join(' | ');
      updateWatchControls();
    }

    function updateWatchControls() {
      const enabled = state.watchEnabled;
      el.watchPollInterval.disabled = enabled;
      el.watchActivePosts.disabled = enabled;
      el.startWatch.disabled = enabled;
      el.stopWatch.disabled = !enabled;
    }

    async function pollExportStatus() {
      try {
        const response = await fetch('/api/export/status', { cache: 'no-store' });
        const data = await response.json();
        renderExportStatus(data);

        if (data.running) {
          window.setTimeout(pollExportStatus, 1500);
        }
      } catch (error) {
        el.exportStatus.textContent = `${t('statusError')}: ${error.message}`;
        el.startExport.disabled = false;
      }
    }

    function renderExportStatus(data) {
      const lines = data.lines || [];
      const statusDetails = formatExportStatusDetails(data);
      const progressLines = statusDetails.length ? statusDetails.concat(lines) : lines;
      el.exportProgress.textContent = progressLines.length ? progressLines.join('\n') : t('noLogs');
      el.exportProgress.scrollTop = el.exportProgress.scrollHeight;

      if (data.running) {
        el.exportStatus.textContent = t('exportRunning');
        el.startExport.disabled = true;
        return;
      }

      if (data.returncode === null || data.returncode === undefined) {
        el.exportStatus.textContent = t('ready');
      } else if (data.returncode === 0) {
        el.exportStatus.textContent = t('exportDone');
        loadLocalExports();
      } else {
        el.exportStatus.textContent = `${t('exportFailed')} ${data.returncode}`;
      }

      el.startExport.disabled = false;
    }

    function formatExportStatusDetails(data) {
      const details = [];

      if (data.current_channel) {
        details.push(`${t('currentChannel')}: ${data.current_channel}`);
      }

      if ((data.completed_channels || []).length) {
        details.push(`${t('completedChannels')}: ${data.completed_channels.join(', ')}`);
      }

      if ((data.failed_channels || []).length) {
        details.push(`${t('failedChannels')}: ${data.failed_channels.join(', ')}`);
      }

      if (data.last_error) {
        details.push(`${t('lastError')}: ${data.last_error}`);
      }

      if (details.length) {
        details.push('');
      }

      return details;
    }

    function populateEmojiFilter() {
      const emojis = getTopEmoji(state.posts, state.comments).map((item) => item.label);
      el.filterEmoji.innerHTML = `<option value="">${escapeHtml(t('all'))}</option>` + emojis
        .map((emoji) => `<option value="${escapeAttribute(emoji)}">${escapeHtml(emoji)}</option>`)
        .join('');
    }

    function groupCommentsByUser(comments) {
      const users = new Map();

      for (const comment of comments) {
        if (!comment.userId) {
          continue;
        }

        const current = users.get(comment.userId) || {
          id: comment.userId,
          username: comment.username,
          fullName: comment.fullName,
          comments: []
        };

        current.username = current.username || comment.username;
        current.fullName = current.fullName || comment.fullName;
        current.comments.push(comment);
        users.set(comment.userId, current);
      }

      return users;
    }

    function getTopEmoji(posts, comments) {
      const totals = new Map();

      for (const post of posts) {
        for (const reaction of post.reactions) {
          addEmoji(totals, reaction);
        }
      }

      for (const comment of comments) {
        for (const reaction of comment.reactions) {
          addEmoji(totals, reaction);
        }
      }

      return Array.from(totals.entries())
        .map(([label, value]) => ({ label, value }))
        .sort((a, b) => b.value - a.value);
    }

    function addEmoji(totals, reaction) {
      const emoji = reaction && reaction.emoji;
      const count = Number(reaction && reaction.count) || 0;

      if (!emoji) {
        return;
      }

      totals.set(emoji, (totals.get(emoji) || 0) + count);
    }

    function countBy(items, getKey) {
      return items.reduce((acc, item) => {
        const key = getKey(item) || '-';
        acc[key] = (acc[key] || 0) + 1;
        return acc;
      }, {});
    }

    function countReactions(posts, comments) {
      return posts.reduce((sum, post) => sum + sumReactions(post.reactions), 0)
        + comments.reduce((sum, comment) => sum + sumReactions(comment.reactions), 0);
    }

    function sumReactions(reactions) {
      return (reactions || []).reduce((sum, reaction) => sum + (Number(reaction.count) || 0), 0);
    }

    function formatReactionList(reactions) {
      if (!reactions || !reactions.length) {
        return '-';
      }

      return reactions
        .map((reaction) => `<span class="pill">${escapeHtml(reaction.emoji || '?')} ${formatNumber(reaction.count || 0)}</span>`)
        .join(' ');
    }

    function renderTelegramLink(link, label) {
      if (!link) {
        return '';
      }

      return `<a class="telegram-link" href="${escapeAttribute(link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
    }

    function renderMedia(path) {
      const url = normalizeMediaUrl(path);

      if (!url) {
        return '';
      }

      const kind = getMediaKind(url);
      const safeUrl = escapeAttribute(url);

      if (kind === 'image') {
        return `<div class="media-preview"><img src="${safeUrl}" alt="media" loading="lazy"></div>`;
      }

      if (kind === 'video') {
        return `<div class="media-preview"><video src="${safeUrl}" controls preload="metadata"></video></div>`;
      }

      if (kind === 'audio') {
        return `<div class="media-preview"><audio src="${safeUrl}" controls preload="metadata"></audio></div>`;
      }

      return `<div class="media-preview"><a class="telegram-link" href="${safeUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('openMedia'))}</a></div>`;
    }

    function normalizeMediaUrl(path) {
      if (!path) {
        return '';
      }

      let value = String(path).replace(/\\/g, '/');

      if (/^(https?:|data:|blob:)/i.test(value)) {
        return value;
      }

      const marker = 'data/content/';
      const markerIndex = value.indexOf(marker);

      if (markerIndex >= 0) {
        return value.slice(markerIndex);
      }

      const fileName = state.fileName ? state.fileName.replace(/\.json$/i, '') : '';

      if (fileName && !value.includes('/')) {
        return `data/content/${fileName}/${value}`;
      }

      return value.replace(/^\/+/, '');
    }

    function getMediaKind(url) {
      const cleanUrl = url.split('?')[0].toLowerCase();

      if (/\.(jpg|jpeg|png|gif|webp|bmp|svg)$/.test(cleanUrl)) {
        return 'image';
      }

      if (/\.(mp4|webm|mov|m4v|avi|mkv)$/.test(cleanUrl)) {
        return 'video';
      }

      if (/\.(mp3|wav|ogg|m4a|aac|flac)$/.test(cleanUrl)) {
        return 'audio';
      }

      return 'file';
    }

    function detectMedia(post) {
      if (post.has_media || post.post_has_media || post.media || post.post_media || post.post_media_path || post.post_media_file || post.photo || post.video || post.document) {
        return true;
      }

      return /https?:\/\/|t\.me\/|youtu\.be|youtube\.com|twitch\.tv|\.jpg|\.jpeg|\.png|\.gif|\.mp4/i.test(post.post_text || '');
    }

    function isReply(comment) {
      if (!comment.replyTo) {
        return false;
      }

      const post = state.posts.find((item) => item.id === comment.postId);
      return Boolean(post && post.comments.some((item) => item.id === comment.replyTo));
    }

    function dateInRange(value, from, to) {
      const timestamp = getTimestamp(value);

      if (!timestamp) {
        return true;
      }

      if (from && timestamp < new Date(`${from}T00:00:00`).getTime()) {
        return false;
      }

      if (to && timestamp > new Date(`${to}T23:59:59`).getTime()) {
        return false;
      }

      return true;
    }

    function formatUserName(user) {
      if (!user) {
        return 'Unknown user';
      }

      const name = [user.first_name, user.last_name].filter(Boolean).join(' ').trim();
      return name || (user.username ? `@${user.username}` : `User ${user.user_id}`);
    }

    function formatDay(value) {
      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return '-';
      }

      return date.toISOString().slice(0, 10);
    }

    function formatInputDate(date) {
      if (!date || Number.isNaN(date.getTime())) {
        return '';
      }

      return date.toISOString().slice(0, 10);
    }

    function formatDate(value) {
      if (!value) {
        return '';
      }

      const date = new Date(value);

      if (Number.isNaN(date.getTime())) {
        return value;
      }

      return new Intl.DateTimeFormat('ru-RU', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    }

    function formatDateTimeValue(value) {
      if (!value) {
        return '-';
      }

      const date = new Date(Number(value) * 1000);

      if (Number.isNaN(date.getTime())) {
        return '-';
      }

      return new Intl.DateTimeFormat('ru-RU', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    }

    function getTimestamp(value) {
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? 0 : date.getTime();
    }

    function formatNumber(value) {
      return new Intl.NumberFormat('ru-RU').format(Number(value) || 0);
    }

    function formatFileSize(bytes) {
      const value = Number(bytes) || 0;

      if (value < 1024) {
        return `${value} B`;
      }

      if (value < 1024 * 1024) {
        return `${(value / 1024).toFixed(1)} KB`;
      }

      return `${(value / 1024 / 1024).toFixed(1)} MB`;
    }

    function resetState() {
      state.rawPosts = [];
      state.posts = [];
      state.filteredPosts = [];
      state.comments = [];
      state.filteredComments = [];
      state.users = new Map();
      state.expandedPostId = null;
      state.sqliteCharts = null;
      state.serverBacked = false;
      state.serverSummary = null;
      state.serverFilteredSummary = null;
      state.serverPostsMeta = null;
      el.compareStatus.textContent = t('compareChooseDates');
      el.compareResults.innerHTML = '';
      renderAll();
    }

    function escapeHtml(value) {
      return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function escapeAttribute(value) {
      return escapeHtml(value).replace(/`/g, '&#096;');
    }

    renderAll();
    updateSchedulerControls();
    updateWatchControls();
    updateModeControls();
    loadAppVersion();
    loadServerConfig();
    loadLocalExports();
    loadSchedulerHistory();
    pollExportStatus();
    pollSchedulerStatus();
    pollWatchStatus();
