export type Language = 'hi' | 'en' | 'gu';

export interface Translations {
  // Common
  home: string;
  search: string;
  loading: string;
  error: string;
  success: string;
  cancel: string;
  save: string;
  delete: string;
  edit: string;
  create: string;
  back: string;
  goBack: string;
  viewAll: string;
  noResults: string;
  actions: string;

  // Header/Navigation
  siteTitle: string;
  siteSubtitle: string;

  // Homepage
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  categoriesTitle: string;
  categoriesDescription: string;
  featuresTitle: string;
  featuresDescription: string;
  latestContentTitle: string;
  latestContentDescription: string;

  // Homepage Stats
  devotionalContent: string;
  available: string;

  // Features
  featureRichLibraryTitle: string;
  featureRichLibraryDesc: string;
  featureCommunityTitle: string;
  featureCommunityDesc: string;
  featureDailyUpdatesTitle: string;
  featureDailyUpdatesDesc: string;

  // Category Page
  backToHome: string;
  content: string;
  otherCategories: string;
  contentComingSoon: string;
  exploreOtherCategories: string;
  viewAllCategories: string;

  // Content Page
  publishedOn: string;
  tags: string;
  viewAllContent: string;
  moreSameCategory: string;
  viewAllContentHome: string;
  share: string;
  mainContent: string;

  // Footer
  footerDescription: string;
  newsletter: string;
  newsletterPlaceholder: string;
  subscribe: string;
  subscribeSuccess: string;
  categoriesFooter: string;
  aboutFooter: string;
  connectWith: string;
  copyright: string;
  madeWithLove: string;

  // Admin Panel
  adminPanel: string;
  viewWebsite: string;
  loggedInAs: string;
  logout: string;
  dashboard: string;
  newContent: string;
  allContent: string;
  categoryManagement: string;
  manageDevotionalContent: string;

  // Admin Dashboard
  totalContent: string;
  totalCategories: string;
  contentThisMonth: string;
  quickActions: string;
  addNewContent: string;
  viewAllContentAdmin: string;
  manageCategoriesAction: string;
  categoryDistribution: string;
  recentContent: string;
  performanceInsights: string;
  avgContentPerCategory: string;
  avgPerWeek: string;
  activeCategories: string;
  noContentYet: string;

  // Content Management
  contentManagement: string;
  searchPlaceholder: string;
  allCategories: string;
  clearFilters: string;
  noContentFound: string;
  createNewContent: string;
  editContent: string;
  deleteContent: string;
  confirmDelete: string;
  deleteConfirmMessage: string;
  contentDeleted: string;
  tryChangingFilters: string;
  startByAddingContent: string;

  // Content Form
  contentTitle: string;
  titlePlaceholder: string;
  contentDescription: string;
  descriptionPlaceholder: string;
  selectCategory: string;
  contentBody: string;
  contentTags: string;
  tagsPlaceholder: string;
  publishedDate: string;
  interactions: string;
  saveContent: string;
  contentSaved: string;
  contentUpdated: string;
  createAndPublishContent: string;

  // Category Management
  categories: string;
  categoryName: string;
  categoryLabel: string;
  categoryDescription: string;
  categoryIcon: string;
  categoryColor: string;
  addCategory: string;
  editCategory: string;
  deleteCategory: string;
  categorySaved: string;
  categoryUpdated: string;
  categoryDeleted: string;

  // Validation Messages
  titleRequired: string;
  descriptionRequired: string;
  categoryRequired: string;
  contentRequired: string;
  tagsRequired: string;
  nameRequired: string;
  labelRequired: string;
  iconRequired: string;
  colorRequired: string;

  // Additional Admin Keys
  slug: string;
  slugRequired: string;
  publishedDateRequired: string;

  // Media upload
  mediaFiles: string;
  uploadMedia: string;
  dragDropFiles: string;
  chooseFiles: string;
  maxFileSize: string;
  supportedFormats: string;
  uploadingFile: string;
  uploadFailed: string;
  mediaUploaded: string;
  deleteMedia: string;
  copyUrl: string;
  fileSize: string;
  format: string;
  dimensions: string;
  duration: string;

  // Aarti Management
  aartiManagement: string;
  totalSessions: string;
  filtered: string;
  createAartiSession: string;
  totalAartiSessions: string;
  totalImages: string;
  totalDuration: string;
  searchAartiSessions: string;
  clear: string;
  noAartiSessions: string;
  noSessionsFound: string;
  startByCreatingFirstSession: string;
  tryAdjustingSearchCriteria: string;
  createFirstSession: string;
  active: string;
  inactive: string;
  noDescriptionProvided: string;
  images: string;
  previewAarti: string;
  editSession: string;
  deleteSession: string;
  deleteAartiSession: string;
  deleteAartiConfirmMessage: string;
  actionCannotBeUndone: string;
  deleting: string;

  // Aarti Create/Edit
  backToAartiManagement: string;
  createNewAartiSession: string;
  editAartiSession: string;
  correctFollowingErrors: string;
  basicInformation: string;
  title: string;
  status: string;
  description: string;
  lyricsOptional: string;
  audioFileRequired: string;
  audioUploadInstructions: string;
  godImagesOptional: string;
  godImagesUploadInstructions: string;
  creating: string;
  updating: string;

  // Aarti Experience
  interactiveExperience: string;
  sacredAudio: string;
  mobileFriendly: string;
  authenticRituals: string;

  // Virtual Aarti Section
  virtualAartiExperience: string;
  virtualAartiDescription: string;
  interactiveDiyaMovement: string;
  interactiveDiyaDescription: string;
  sacredAudioExperience: string;
  sacredAudioDescription: string;
  visualEffects: string;
  visualEffectsDescription: string;
  mobileFriendlyDescription: string;
  startVirtualAarti: string;
  hanumanAartiExample: string;

  // Aarti Page
  loadingAartiSessions: string;
  virtualAarti: string;
  aartiPageDescription: string;
  aartiSessions: string;
  noAartiSessionsAvailable: string;
  aarti: string;
  startAarti: string;
  gainSpiritualExperience: string;
  connectWithDivine: string;

  // Aarti Experience Page
  backToAartiSessions: string;
  chooseImage: string;
  chooseGodGoddessImage: string;
  noImageSelected: string;
  audioControls: string;
  volume: string;
  howToPerformAarti: string;
  clickPlayToStart: string;
  moveMouseOrFinger: string;
  moveDiyaInCircles: string;
  watchSparklesAndFeel: string;
  aartiComplete: string;
  divineBlessingsMessage: string;
  performAgain: string;
  blessed: string;
  yourAartiCompleted: string;

  // Admin Aarti Management
  loadingAartiSessionsAdmin: string;
  totalSessionsFiltered: string;
  searchAartiSessionsAdmin: string;

  // Admin Pages Additional
  manageCategories: string;
  adjustSearchCriteria: string;
  addFirstContent: string;
  contentNotFound: string;
  contentNotExistMessage: string;
  editAndUpdateContent: string;
  slugLabel: string;
  createNewContentMessage: string;

  // Admin Categories Page
  categoryManagementDescription: string;
  noCategoriesFound: string;
  addFirstCategory: string;
  errorSavingCategory: string;
  errorDeletingCategory: string;
  deleteCategoryWarning: string;
  colorBlue: string;
  colorOrange: string;
  colorRed: string;
  colorPurple: string;
  colorGreen: string;
  colorYellow: string;
  colorPink: string;
  colorIndigo: string;

  // Admin Login Page
  wrongUsernamePassword: string;
  loginError: string;
  adminLogin: string;
  loginToAccessAdmin: string;
  username: string;
  password: string;
  loggingIn: string;
  loginInformation: string;
  usernamePasswordLoadedFromEnv: string;
  setAdminUsernamePassword: string;

  // Aarti Experience Page
  loadingAartiSession: string;
  sessionNotFound: string;
  sessionNotFoundMessage: string;

  // Auth
  welcome: string;
  loginToAccess: string;
  enterOtpSentTo: string;
  mobileNumber: string;
  sendOtp: string;
  otp: string;
  verifyOtp: string;
  register: string;
  registerAndLogin: string;
  login: string;
  yourName: string;
  enterName: string;
  enterValidMobile: string;
  changeNumber: string;
  devUseOtp: string;
  pleaseEnterName: string;
  verificationFailed: string;
  failedToSendOtp: string;
  somethingWentWrong: string;

  // Profile
  myProfile: string;
  myFavorites: string;
  noFavoritesYet: string;
  exploreContent: string;
  joined: string;
  role: string;
  admin: string;
  user: string;

  // Admin Users
  userManagement: string;
  totalUsers: string;
  searchUsers: string;
  noUsersFound: string;
  userId: string;
  name: string;
  mobile: string;
  joinedDate: string;
}

export const translations: Record<Language, Translations> = {
  hi: {
    // Common
    home: 'होम',
    search: 'खोज',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    cancel: 'रद्द करें',
    save: 'सेव करें',
    delete: 'डिलीट करें',
    edit: 'संपादित करें',
    create: 'बनाएं',
    back: 'वापस',
    goBack: 'वापस जाएं',
    viewAll: 'सभी देखें',
    noResults: 'कोई परिणाम नहीं मिला',
    actions: 'कार्य',

    // Header/Navigation
    siteTitle: 'भक्ति सागर',
    siteSubtitle: 'Your Daily Dose of Devotion',

    // Homepage
    heroTitle: 'हिंदू धर्म की पवित्र भक्ति सामग्री का संग्रह',
    heroSubtitle: 'भक्ति सागर',
    heroDescription: 'भजन, आरती, मंत्र और श्लोक के माध्यम से अपनी आध्यात्मिक यात्रा को आगे बढ़ाएं। हमारे साथ दिव्यता का अनुभव करें और मन की शांति पाएं।',
    categoriesTitle: 'श्रेणी के अनुसार खोजें',
    categoriesDescription: 'अपनी पसंदीदा श्रेणी चुनें और संबंधित सामग्री देखें',
    featuresTitle: 'क्यों चुनें भक्ति सागर?',
    featuresDescription: 'आध्यात्मिक यात्रा के लिए सबसे विश्वसनीय मंच',
    latestContentTitle: 'नवीनतम भक्ति सामग्री',
    latestContentDescription: 'हमारे नवीनतम संग्रह से अपनी आध्यात्मिक यात्रा को समृद्ध बनाएं',

    // Homepage Stats
    devotionalContent: 'भक्ति सामग्री',
    available: 'उपलब्ध',

    // Features
    featureRichLibraryTitle: 'समृद्ध सामग्री संग्रह',
    featureRichLibraryDesc: 'हजारों प्रामाणिक भक्ति सामग्री',
    featureCommunityTitle: 'समुदायिक संचालित',
    featureCommunityDesc: 'भक्ति विशेषज्ञों द्वारा चुनी गई सामग्री',
    featureDailyUpdatesTitle: 'दैनिक अपडेट',
    featureDailyUpdatesDesc: 'प्रतिदिन नई आध्यात्मिक सामग्री',

    // Category Page
    backToHome: 'होम पर वापस जाएं',
    content: 'सामग्री',
    otherCategories: 'अन्य श्रेणियां',
    contentComingSoon: 'जल्द ही इस श्रेणी में नई सामग्री जोड़ी जाएगी।',
    exploreOtherCategories: 'अन्य श्रेणियों का अन्वेषण करें',
    viewAllCategories: 'सभी श्रेणियों को देखें',

    // Content Page
    publishedOn: 'प्रकाशित:',
    tags: 'टैग्स',
    viewAllContent: 'सभी सामग्री देखें',
    moreSameCategory: 'इसी श्रेणी की और सामग्री',
    viewAllContentHome: 'सभी सामग्री देखें',
    share: 'शेयर करें',
    mainContent: 'मुख्य सामग्री',

    // Footer
    footerDescription: 'हिंदू धर्म की पवित्र भक्ति सामग्री का संग्रह। भजन, आरती, मंत्र और श्लोक के माध्यम से अपनी आध्यात्मिक यात्रा को आगे बढ़ाएं और दिव्यता का अनुभव करें।',
    newsletter: 'न्यूज़लेटर',
    newsletterPlaceholder: 'अपना ईमेल दर्ज करें',
    subscribe: 'सब्स्क्राइब करें',
    subscribeSuccess: 'धन्यवाद! आप सफलतापूर्वक सब्स्क्राइब हो गए हैं।',
    categoriesFooter: 'श्रेणियाँ',
    aboutFooter: 'जानकारी',
    connectWith: 'हमसे जुड़ें',
    copyright: '© 2024 भक्ति सागर। सभी अधिकार सुरक्षित।',
    madeWithLove: 'भक्ति भाव से बनाया गया ❤️',

    // Admin Panel
    adminPanel: 'एडमिन पैनल',
    viewWebsite: 'वेबसाइट देखें',
    loggedInAs: 'admin के रूप में लॉग इन',
    logout: 'लॉग आउट',
    dashboard: 'डैशबोर्ड',
    newContent: 'नई सामग्री',
    allContent: 'सभी सामग्री',
    categoryManagement: 'कैटेगरी प्रबंधन',
    manageDevotionalContent: 'भक्ति सामग्री प्रबंधन',

    // Admin Dashboard
    totalContent: 'कुल सामग्री',
    totalCategories: 'कुल श्रेणियां',
    contentThisMonth: 'इस माह की सामग्री',
    quickActions: 'त्वरित कार्य',
    addNewContent: 'नई सामग्री जोड़ें',
    viewAllContentAdmin: 'सभी सामग्री देखें',
    manageCategoriesAction: 'कैटेगरी प्रबंधन',
    categoryDistribution: 'श्रेणी के अनुसार वितरण',
    recentContent: 'हाल की सामग्री',
    performanceInsights: 'प्रदर्शन अंतर्दृष्टि',
    avgContentPerCategory: 'प्रति श्रेणी औसत सामग्री',
    avgPerWeek: 'प्रति सप्ताह औसत (इस माह)',
    activeCategories: 'सक्रिय श्रेणियां',
    noContentYet: 'अभी तक कोई सामग्री नहीं है',

    // Content Management
    contentManagement: 'सामग्री प्रबंधन',
    searchPlaceholder: 'शीर्षक, विवरण या टैग में खोजें...',
    allCategories: 'सभी श्रेणियां',
    clearFilters: 'फ़िल्टर साफ़ करें',
    noContentFound: 'कोई सामग्री नहीं मिली',
    createNewContent: 'नई सामग्री बनाएं',
    editContent: 'सामग्री संपादित करें',
    deleteContent: 'सामग्री हटाएं',
    confirmDelete: 'हटाने की पुष्टि करें',
    deleteConfirmMessage: 'क्या आप वाकई इस सामग्री को हटाना चाहते हैं?',
    contentDeleted: 'सामग्री सफलतापूर्वक हटा दी गई',
    tryChangingFilters: 'फ़िल्टर बदलने की कोशिश करें',
    startByAddingContent: 'सामग्री जोड़ने से शुरू करें',

    // Content Form
    contentTitle: 'शीर्षक',
    titlePlaceholder: 'सामग्री का शीर्षक दर्ज करें',
    contentDescription: 'विवरण',
    descriptionPlaceholder: 'सामग्री का संक्षिप्त विवरण',
    selectCategory: 'श्रेणी चुनें',
    contentBody: 'सामग्री',
    contentTags: 'टैग',
    tagsPlaceholder: 'टैग कॉमा से अलग करें',
    publishedDate: 'प्रकाशन दिनांक',
    interactions: 'प्रतिक्रियाएं',
    saveContent: 'सामग्री सहेजें',
    contentSaved: 'सामग्री सफलतापूर्वक सहेजी गई',
    contentUpdated: 'सामग्री सफलतापूर्वक अपडेट की गई',
    createAndPublishContent: 'सामग्री बनाने और प्रकाशित करने',

    // Category Management
    categories: 'श्रेणियां',
    categoryName: 'श्रेणी नाम',
    categoryLabel: 'श्रेणी लेबल',
    categoryDescription: 'श्रेणी विवरण',
    categoryIcon: 'श्रेणी आइकन',
    categoryColor: 'श्रेणी रंग',
    addCategory: 'श्रेणी जोड़ें',
    editCategory: 'श्रेणी संपादित करें',
    deleteCategory: 'श्रेणी हटाएं',
    categorySaved: 'श्रेणी सफलतापूर्वक सहेजी गई',
    categoryUpdated: 'श्रेणी सफलतापूर्वक अपडेट की गई',
    categoryDeleted: 'श्रेणी सफलतापूर्वक हटा दी गई',

    // Validation Messages
    titleRequired: 'शीर्षक आवश्यक है',
    descriptionRequired: 'विवरण आवश्यक है',
    categoryRequired: 'श्रेणी आवश्यक है',
    contentRequired: 'सामग्री आवश्यक है',
    tagsRequired: 'कम से कम एक टैग आवश्यक है',
    nameRequired: 'नाम आवश्यक है',
    labelRequired: 'लेबल आवश्यक है',
    iconRequired: 'आइकन आवश्यक है',
    colorRequired: 'रंग आवश्यक है',

    // Additional Admin Keys
    slug: 'स्लग',
    slugRequired: 'स्लग आवश्यक है',
    publishedDateRequired: 'प्रकाशन दिनांक आवश्यक है',

    // Media upload
    mediaFiles: 'मीडिया फाइलें',
    uploadMedia: 'मीडिया अपलोड करें',
    dragDropFiles: 'फाइलों को यहाँ खींचें और छोड़ें, या फाइल चुनने के लिए क्लिक करें',
    chooseFiles: 'फाइलें चुनें',
    maxFileSize: 'अधिकतम 50MB प्रति फाइल',
    supportedFormats: 'समर्थित: चित्र, ऑडियो, वीडियो',
    uploadingFile: 'अपलोड हो रहा है...',
    uploadFailed: 'अपलोड असफल',
    mediaUploaded: 'मीडिया सफलतापूर्वक अपलोड हुआ',
    deleteMedia: 'मीडिया हटाएं',
    copyUrl: 'URL कॉपी करें',
    fileSize: 'फाइल साइज़',
    format: 'फॉर्मेट',
    dimensions: 'आयाम',
    duration: 'अवधि',

    // Aarti Management
    aartiManagement: 'आरती प्रबंधन',
    totalSessions: 'कुल सत्र',
    filtered: 'फ़िल्टर हुए',
    createAartiSession: 'आरती सत्र बनाएं',
    totalAartiSessions: 'कुल आरती सत्र',
    totalImages: 'कुल छवियां',
    totalDuration: 'कुल अवधि',
    searchAartiSessions: 'आरती सत्र खोजें...',
    clear: 'साफ़ करें',
    noAartiSessions: 'कोई आरती सत्र नहीं',
    noSessionsFound: 'कोई सत्र नहीं मिला',
    startByCreatingFirstSession: 'पहला आरती सत्र बनाकर शुरू करें',
    tryAdjustingSearchCriteria: 'खोज मानकों को समायोजित करने की कोशिश करें',
    createFirstSession: 'पहला सत्र बनाएं',
    active: 'सक्रिय',
    inactive: 'असक्रिय',
    noDescriptionProvided: 'कोई विवरण नहीं दिया गया',
    images: 'छवियां',
    previewAarti: 'आरती पूर्वावलोकन',
    editSession: 'सत्र संपादित करें',
    deleteSession: 'सत्र हटाएं',
    deleteAartiSession: 'आरती सत्र हटाएं',
    deleteAartiConfirmMessage: 'क्या आप वाकई "{title}" को हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं की जा सकती।',
    actionCannotBeUndone: 'यह कार्य पूर्ववत नहीं हो सकता',
    deleting: 'हटाया जा रहा है...',

    // Aarti Create/Edit
    backToAartiManagement: 'आरती प्रबंधन पर वापस जाएं',
    createNewAartiSession: 'नया आरती सत्र बनाएं',
    editAartiSession: 'आरती सत्र संपादित करें',
    correctFollowingErrors: 'निम्नलिखित त्रुटियों को सही करें:',
    basicInformation: 'मूलभूत जानकारी',
    title: 'शीर्षक',
    status: 'स्थिति',
    description: 'विवरण',
    lyricsOptional: 'गीत के बोल (वैकल्पिक)',
    audioFileRequired: 'ऑडियो फ़ाइल आवश्यक है',
    audioUploadInstructions: 'आरती ऑडियो फ़ाइल अपलोड करें। समर्थित फॉर्मेट: MP3, WAV, OGG, M4A',
    godImagesOptional: 'देवी-देवताओं की छवियां (वैकल्पिक)',
    godImagesUploadInstructions: 'देवी-देवताओं की छवियां अपलोड करें जिन्हें उपयोगकर्ता इस आरती के दौरान चुन सकते हैं। आप कई छवियां अपलोड कर सकते हैं।',
    creating: 'बनाया जा रहा है...',
    updating: 'अपडेट किया जा रहा है...',

    // Aarti Experience
    interactiveExperience: 'इंटरैक्टिव अनुभव',
    sacredAudio: 'दिव्य ऑडियो',
    mobileFriendly: 'मोबाइल फ्रेंडली',
    authenticRituals: 'दिव्य प्रक्रियाएं',

    // Virtual Aarti Section
    virtualAartiExperience: 'वर्चुअल आरती अनुभव 🪔',
    virtualAartiDescription: 'हमारे इंटरैक्टिव वर्चुअल आरती सत्रों के माध्यम से दिव्य कृपा का अनुभव करें। पवित्र दीया चलाकर आध्यात्मिक ऊर्जा से जुड़ें।',
    interactiveDiyaMovement: 'इंटरैक्टिव दीया मूवमेंट',
    interactiveDiyaDescription: 'माउस या टच के साथ अपने चुने हुए देवता के चारों ओर पवित्र दीया घुमाएं',
    sacredAudioExperience: 'दिव्य ऑडियो अनुभव',
    sacredAudioDescription: 'पूर्ण ऑडियो नियंत्रण के साथ प्रामाणिक आरती गीत सुनें',
    visualEffects: 'दृश्य प्रभाव',
    visualEffectsDescription: 'स्पार्कल्स, ग्लो इफेक्ट्स और उत्सव एनिमेशन का आनंद लें',
    mobileFriendlyDescription: 'टच सपोर्ट के साथ मोबाइल डिवाइस के लिए अनुकूलित',
    startVirtualAarti: 'वर्चुअल आरती शुरू करें',
    hanumanAartiExample: 'भगवान हनुमान जी की आरती',

    // Aarti Page
    loadingAartiSessions: 'आरती सत्र लोड हो रहे हैं...',
    virtualAarti: 'वर्चुअल आरती 🪔',
    aartiPageDescription: 'हमारे इंटरैक्टिव वर्चुअल आरती सत्रों के माध्यम से दिव्य कृपा का अनुभव करें। अपने पसंदीदा देवता को चुनें और पवित्र दीया आंदोलनों के साथ आरती करें।',
    aartiSessions: 'आरती सत्र',
    noAartiSessionsAvailable: 'फिलहाल कोई आरती सत्र उपलब्ध नहीं हैं',
    aarti: 'आरती',
    startAarti: 'आरती शुरू करें',
    gainSpiritualExperience: 'आध्यात्मिक अनुभव प्राप्त करें',
    connectWithDivine: 'हमारे इंटरैक्टिव वर्चुअल आरती अनुभव के माध्यम से दिव्य से जुड़ें। स्क्रीन पर पवित्र दीया चलाएं और आध्यात्मिक ऊर्जा महसूस करें।',

    // Aarti Experience Page
    backToAartiSessions: 'आरती सत्रों पर वापस जाएं',
    chooseImage: 'छवि चुनें',
    chooseGodGoddessImage: 'भगवान/देवी की छवि चुनें',
    noImageSelected: 'कोई छवि चयनित नहीं',
    audioControls: 'ऑडियो नियंत्रण',
    volume: 'आवाज़',
    howToPerformAarti: 'आरती कैसे करें',
    clickPlayToStart: 'आरती ऑडियो शुरू करने के लिए प्ले पर क्लिक करें',
    moveMouseOrFinger: 'दीया को नियंत्रित करने के लिए अपना माउस या उंगली हिलाएं',
    moveDiyaInCircles: 'देवता के ऊपर दीया को गोल घुमाएं',
    watchSparklesAndFeel: 'चमक देखें और दिव्य ऊर्जा महसूस करें',
    aartiComplete: 'आरती पूर्ण!',
    divineBlessingsMessage: 'दिव्य आशीर्वाद आपके साथ हो। आपकी आरती सफलतापूर्वक पूर्ण हो गई है।',
    performAgain: 'फिर से करें',
    blessed: 'आशीर्वाद!',
    yourAartiCompleted: 'आपकी आरती पूर्ण हो गई है',

    // Admin Aarti Management
    loadingAartiSessionsAdmin: 'आरती सत्र लोड हो रहे हैं...',
    totalSessionsFiltered: 'कुल सत्र: {total}, फ़िल्टर किए गए: {filtered}',
    searchAartiSessionsAdmin: 'आरती सत्र खोजें...',

    // Admin Pages Additional
    manageCategories: 'श्रेणियां प्रबंधित करें',
    adjustSearchCriteria: 'अपने खोज शब्द या फ़िल्टर बदलकर फिर से कोशिश करें',
    addFirstContent: 'अपनी पहली भक्ति सामग्री जोड़कर शुरुआत करें',
    contentNotFound: 'सामग्री नहीं मिली',
    contentNotExistMessage: 'यह सामग्री मौजूद नहीं है या डिलीट हो गई है।',
    editAndUpdateContent: 'सामग्री को संपादित करें और अपडेट करें',
    slugLabel: 'स्लग (URL) *',
    createNewContentMessage: 'नई भक्ति सामग्री बनाएं और प्रकाशित करें',

    // Admin Categories Page
    categoryManagementDescription: 'सामग्री की श्रेणियों को जोड़ें, संपादित करें और प्रबंधित करें',
    noCategoriesFound: 'कोई कैटेगरी नहीं मिली',
    addFirstCategory: 'अपनी पहली कैटेगरी बनाकर शुरुआत करें',
    errorSavingCategory: 'कैटेगरी सेव करने में त्रुटि हुई',
    errorDeletingCategory: 'कैटेगरी डिलीट करने में त्रुटि हुई',
    deleteCategoryWarning: 'श्रेणी "{category}" को हटाने से सभी संबंधित सामग्री भी हट जाएगी।',
    colorBlue: 'नीला',
    colorOrange: 'नारंगी',
    colorRed: 'लाल',
    colorPurple: 'बैंगनी',
    colorGreen: 'हरा',
    colorYellow: 'पीला',
    colorPink: 'गुलाबी',
    colorIndigo: 'जामुनी',

    // Admin Login Page
    wrongUsernamePassword: 'गलत उपयोगकर्ता नाम या पासवर्ड',
    loginError: 'लॉगिन में त्रुटि हुई',
    adminLogin: 'एडमिन लॉगिन',
    loginToAccessAdmin: 'एडमिन पैनल में प्रवेश के लिए लॉगिन करें',
    username: 'उपयोगकर्ता नाम',
    password: 'पासवर्ड',
    loggingIn: 'लॉगिन हो रहा है...',
    loginInformation: 'प्रवेश जानकारी:',
    usernamePasswordLoadedFromEnv: 'उपयोगकर्ता नाम और पासवर्ड .env.local फ़ाइल से लोड होते हैं',
    setAdminUsernamePassword: 'ADMIN_USERNAME और ADMIN_PASSWORD सेट करें',

    // Aarti Experience Page
    loadingAartiSession: 'आरती सत्र लोड हो रहा है...',
    sessionNotFound: 'सत्र नहीं मिला',
    sessionNotFoundMessage: 'आपके द्वारा खोजा जा रहा आरती सत्र मौजूद नहीं है।',

    // Auth
    welcome: 'स्वागत है',
    loginToAccess: 'भक्ति सागर में प्रवेश करने के लिए लॉग इन करें',
    enterOtpSentTo: '{mobile} पर भेजा गया OTP दर्ज करें',
    mobileNumber: 'मोबाइल नंबर',
    sendOtp: 'OTP भेजें',
    otp: 'OTP',
    verifyOtp: 'OTP सत्यापित करें',
    register: 'पंजीकरण करें',
    registerAndLogin: 'रजिस्टर करें और प्रवेश करें',
    login: 'लॉग इन करें',
    yourName: 'आपका नाम',
    enterName: 'अपना नाम दर्ज करें',
    enterValidMobile: 'कृपया एक मान्य 10-अंकीय मोबाइल नंबर दर्ज करें',
    changeNumber: 'नंबर बदलें',
    devUseOtp: '(विकास के लिए: 123456 का उपयोग करें)',
    pleaseEnterName: 'कृपया अपना नाम और OTP दर्ज करें',
    verificationFailed: 'सत्यापन विफल रहा',
    failedToSendOtp: 'OTP भेजने में विफल',
    somethingWentWrong: 'कुछ गलत हो गया',

    // Profile
    myProfile: 'मेरी प्रोफाइल',
    myFavorites: 'मेरी पसंदीदा सामग्री',
    noFavoritesYet: 'आपने अभी तक कोई सामग्री पसंदीदा में नहीं जोड़ी है',
    exploreContent: 'सामग्री खोजें',
    joined: 'जुड़े',
    role: 'भूमिका',
    admin: 'एडमिन',
    user: 'उपयोगकर्ता',

    // Admin Users
    userManagement: 'उपयोगकर्ता प्रबंधन',
    totalUsers: 'कुल उपयोगकर्ता',
    searchUsers: 'नाम या मोबाइल नंबर से खोजें...',
    noUsersFound: 'कोई उपयोगकर्ता नहीं मिला',
    userId: 'यूज़र आईडी',
    name: 'नाम',
    mobile: 'मोबाइल',
    joinedDate: 'जुड़ने की तारीख',
  },

  en: {
    // Common
    home: 'Home',
    search: 'Search',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    cancel: 'Cancel',
    save: 'Save',
    delete: 'Delete',
    edit: 'Edit',
    create: 'Create',
    back: 'Back',
    goBack: 'Go Back',
    viewAll: 'View All',
    noResults: 'No results found',
    actions: 'Actions',

    // Header/Navigation
    siteTitle: 'Bhakti Sagar',
    siteSubtitle: 'Your Daily Dose of Devotion',

    // Homepage
    heroTitle: 'Treasure of Sacred Devotional Content',
    heroSubtitle: 'Bhakti Sagar',
    heroDescription: 'Enrich your spiritual journey with thousands of authentic bhajans, aartis, mantras and shlokas. Get daily inspiration from our vast collection.',
    categoriesTitle: 'Diversity of Devotion',
    categoriesDescription: 'Discover various types of spiritual content',
    featuresTitle: 'Why Choose Bhakti Sagar?',
    featuresDescription: 'Complete solution for your spiritual needs',
    latestContentTitle: 'Latest Content',
    latestContentDescription: 'Check out recently added devotional content',

    // Homepage Stats
    devotionalContent: 'Devotional Content',
    available: 'Available',

    // Features
    featureRichLibraryTitle: 'Rich Library',
    featureRichLibraryDesc: 'Thousands of authentic devotional content',
    featureCommunityTitle: 'Community Driven',
    featureCommunityDesc: 'Content curated by devotional experts',
    featureDailyUpdatesTitle: 'Daily Updates',
    featureDailyUpdatesDesc: 'Fresh spiritual content every day',

    // Category Page
    backToHome: 'Back to Home',
    content: 'Content',
    otherCategories: 'Other Categories',
    contentComingSoon: 'New content will be added to this category soon.',
    exploreOtherCategories: 'Explore Other Categories',
    viewAllCategories: 'View All Categories',

    // Content Page
    publishedOn: 'Published:',
    tags: 'Tags',
    viewAllContent: 'View All Content',
    moreSameCategory: 'More from Same Category',
    viewAllContentHome: 'View All Content',
    share: 'Share',
    mainContent: 'Main Content',

    // Footer
    footerDescription: 'Collection of sacred Hindu devotional content. Advance your spiritual journey through bhajans, aartis, mantras and shlokas and experience divinity.',
    newsletter: 'Get Daily Inspiration',
    newsletterPlaceholder: 'Enter your email',
    subscribe: 'Subscribe',
    subscribeSuccess: 'Thank you! You have successfully subscribed.',
    categoriesFooter: 'Categories',
    aboutFooter: 'About',
    connectWith: 'Connect With Us',
    copyright: '© 2024 Bhakti Sagar. All rights reserved.',
    madeWithLove: 'Made with devotion ❤️',

    // Admin Panel
    adminPanel: 'Admin Panel',
    viewWebsite: 'View Website',
    loggedInAs: 'Logged in as admin',
    logout: 'Logout',
    dashboard: 'Dashboard',
    newContent: 'New Content',
    allContent: 'All Content',
    categoryManagement: 'Category Management',
    manageDevotionalContent: 'Manage Devotional Content',

    // Admin Dashboard
    totalContent: 'Total Content',
    totalCategories: 'Total Categories',
    contentThisMonth: 'Content This Month',
    quickActions: 'Quick Actions',
    addNewContent: 'Add New Content',
    viewAllContentAdmin: 'View All Content',
    manageCategoriesAction: 'Manage Categories',
    categoryDistribution: 'Category Distribution',
    recentContent: 'Recent Content',
    performanceInsights: 'Performance Insights',
    avgContentPerCategory: 'Average Content per Category',
    avgPerWeek: 'Average per Week (This Month)',
    activeCategories: 'Active Categories',
    noContentYet: 'No content available yet',

    // Content Management
    contentManagement: 'Content Management',
    searchPlaceholder: 'Search in title, description or tags...',
    allCategories: 'All Categories',
    clearFilters: 'Clear Filters',
    noContentFound: 'No content found',
    createNewContent: 'Create New Content',
    editContent: 'Edit Content',
    deleteContent: 'Delete Content',
    confirmDelete: 'Confirm Delete',
    deleteConfirmMessage: 'Are you sure you want to delete this content?',
    contentDeleted: 'Content deleted successfully',
    tryChangingFilters: 'Try changing filters',
    startByAddingContent: 'Start by adding content',

    // Content Form
    contentTitle: 'Title',
    titlePlaceholder: 'Enter content title',
    contentDescription: 'Description',
    descriptionPlaceholder: 'Brief description of content',
    selectCategory: 'Select Category',
    contentBody: 'Content',
    contentTags: 'Tags',
    tagsPlaceholder: 'Separate tags with commas',
    publishedDate: 'Published Date',
    interactions: 'Interactions',
    saveContent: 'Save Content',
    contentSaved: 'Content saved successfully',
    contentUpdated: 'Content updated successfully',
    createAndPublishContent: 'Create and Publish Content',

    // Category Management
    categories: 'Categories',
    categoryName: 'Category Name',
    categoryLabel: 'Category Label',
    categoryDescription: 'Category Description',
    categoryIcon: 'Category Icon',
    categoryColor: 'Category Color',
    addCategory: 'Add Category',
    editCategory: 'Edit Category',
    deleteCategory: 'Delete Category',
    categorySaved: 'Category saved successfully',
    categoryUpdated: 'Category updated successfully',
    categoryDeleted: 'Category deleted successfully',

    // Validation Messages
    titleRequired: 'Title is required',
    descriptionRequired: 'Description is required',
    categoryRequired: 'Category is required',
    contentRequired: 'Content is required',
    tagsRequired: 'At least one tag is required',
    nameRequired: 'Name is required',
    labelRequired: 'Label is required',
    iconRequired: 'Icon is required',
    colorRequired: 'Color is required',

    // Additional Admin Keys
    slug: 'Slug',
    slugRequired: 'Slug is required',
    publishedDateRequired: 'Published date is required',

    // Media upload
    mediaFiles: 'Media Files',
    uploadMedia: 'Upload Media',
    dragDropFiles: 'Drag and drop files here or click to choose files',
    chooseFiles: 'Choose Files',
    maxFileSize: 'Max 50MB per file',
    supportedFormats: 'Supported: Images, Audio, Video',
    uploadingFile: 'Uploading...',
    uploadFailed: 'Upload failed',
    mediaUploaded: 'Media uploaded successfully',
    deleteMedia: 'Delete Media',
    copyUrl: 'Copy URL',
    fileSize: 'File Size',
    format: 'Format',
    dimensions: 'Dimensions',
    duration: 'Duration',

    // Aarti Management
    aartiManagement: 'Aarti Management',
    totalSessions: 'Total Sessions',
    filtered: 'Filtered',
    createAartiSession: 'Create Aarti Session',
    totalAartiSessions: 'Total Aarti Sessions',
    totalImages: 'Total Images',
    totalDuration: 'Total Duration',
    searchAartiSessions: 'Search Aarti Sessions',
    clear: 'Clear',
    noAartiSessions: 'No Aarti Sessions',
    noSessionsFound: 'No sessions found',
    startByCreatingFirstSession: 'Start by creating first session',
    tryAdjustingSearchCriteria: 'Try adjusting search criteria',
    createFirstSession: 'Create First Session',
    active: 'Active',
    inactive: 'Inactive',
    noDescriptionProvided: 'No description provided',
    images: 'Images',
    previewAarti: 'Preview Aarti',
    editSession: 'Edit Session',
    deleteSession: 'Delete Session',
    deleteAartiSession: 'Delete Aarti Session',
    deleteAartiConfirmMessage: 'Are you sure you want to delete "{title}"? This action cannot be undone.',
    actionCannotBeUndone: 'Action cannot be undone',
    deleting: 'Deleting',

    // Aarti Create/Edit
    backToAartiManagement: 'Back to Aarti Management',
    createNewAartiSession: 'Create New Aarti Session',
    editAartiSession: 'Edit Aarti Session',
    correctFollowingErrors: 'Please correct the following errors:',
    basicInformation: 'Basic Information',
    title: 'Title',
    status: 'Status',
    description: 'Description',
    lyricsOptional: 'Lyrics (Optional)',
    audioFileRequired: 'Audio File *',
    audioUploadInstructions: 'Upload the aarti audio file. Supported formats: MP3, WAV, OGG, M4A',
    godImagesOptional: 'God/Goddess Images (Optional)',
    godImagesUploadInstructions: 'Upload images of gods/goddesses that users can choose from during this aarti. You can upload multiple images.',
    creating: 'Creating...',
    updating: 'Updating...',

    // Aarti Experience
    interactiveExperience: 'Interactive Experience',
    sacredAudio: 'Sacred Audio',
    mobileFriendly: 'Mobile Friendly',
    authenticRituals: 'Authentic Rituals',

    // Virtual Aarti Section
    virtualAartiExperience: 'Virtual Aarti Experience 🪔',
    virtualAartiDescription: 'Experience the divine grace through our interactive virtual aarti sessions. Move the sacred diya and connect with the spiritual energy.',
    interactiveDiyaMovement: 'Interactive Diya Movement',
    interactiveDiyaDescription: 'Move the sacred diya around your chosen deity with mouse or touch gestures',
    sacredAudioExperience: 'Sacred Audio Experience',
    sacredAudioDescription: 'Listen to authentic aarti songs with full audio controls',
    visualEffects: 'Visual Effects',
    visualEffectsDescription: 'Enjoy sparkles, glow effects, and celebration animations',
    mobileFriendlyDescription: 'Optimized for mobile devices with touch support',
    startVirtualAarti: 'Start Virtual Aarti',
    hanumanAartiExample: 'Lord Hanuman\'s Aarti',

    // Aarti Page
    loadingAartiSessions: 'Loading aarti sessions...',
    virtualAarti: 'Virtual Aarti 🪔',
    aartiPageDescription: 'Experience the divine grace through our interactive virtual aarti sessions. Choose your favorite deity and perform aarti with sacred diya movements.',
    aartiSessions: 'Aarti Sessions',
    noAartiSessionsAvailable: 'No aarti sessions are available at the moment',
    aarti: 'Aarti',
    startAarti: 'Start Aarti',
    gainSpiritualExperience: 'Gain Spiritual Experience',
    connectWithDivine: 'Connect with the divine through our interactive virtual aarti experience. Move the sacred diya across the screen and feel the spiritual energy.',

    // Aarti Experience Page
    backToAartiSessions: 'Back to Aarti Sessions',
    chooseImage: 'Choose Image',
    chooseGodGoddessImage: 'Choose God/Goddess Image',
    noImageSelected: 'No image selected',
    audioControls: 'Audio Controls',
    volume: 'Volume',
    howToPerformAarti: 'How to Perform Aarti',
    clickPlayToStart: 'Click play to start the aarti audio',
    moveMouseOrFinger: 'Move your mouse or finger to control the diya',
    moveDiyaInCircles: 'Move the diya in circular motions over the deity',
    watchSparklesAndFeel: 'Watch the sparkles and feel the divine energy',
    aartiComplete: 'Aarti Complete!',
    divineBlessingsMessage: 'May the divine blessings be with you. Your aarti has been completed successfully.',
    performAgain: 'Perform Again',
    blessed: 'Blessed!',
    yourAartiCompleted: 'Your aarti has been completed',

    // Admin Aarti Management
    loadingAartiSessionsAdmin: 'Loading aarti sessions...',
    totalSessionsFiltered: 'Total Sessions: {total}, Filtered: {filtered}',
    searchAartiSessionsAdmin: 'Search aarti sessions...',

    // Admin Pages Additional
    manageCategories: 'Manage Categories',
    adjustSearchCriteria: 'Try adjusting your search criteria',
    addFirstContent: 'Get started by adding your first devotional content',
    contentNotFound: 'Content Not Found',
    contentNotExistMessage: 'This content does not exist or has been deleted.',
    editAndUpdateContent: 'Edit and update content',
    slugLabel: 'Slug (URL) *',
    createNewContentMessage: 'Create and publish new devotional content',

    // Admin Categories Page
    categoryManagementDescription: 'Add, edit and manage content categories',
    noCategoriesFound: 'No categories found',
    addFirstCategory: 'Get started by creating your first category',
    errorSavingCategory: 'Error saving category',
    errorDeletingCategory: 'Error deleting category',
    deleteCategoryWarning: 'Deleting category "{category}" will also remove all related content.',
    colorBlue: 'Blue',
    colorOrange: 'Orange',
    colorRed: 'Red',
    colorPurple: 'Purple',
    colorGreen: 'Green',
    colorYellow: 'Yellow',
    colorPink: 'Pink',
    colorIndigo: 'Indigo',

    // Admin Login Page
    wrongUsernamePassword: 'Wrong username or password',
    loginError: 'Login error occurred',
    adminLogin: 'Admin Login',
    loginToAccessAdmin: 'Login to access admin panel',
    username: 'Username',
    password: 'Password',
    loggingIn: 'Logging in...',
    loginInformation: 'Login Information:',
    usernamePasswordLoadedFromEnv: 'Username and password are loaded from .env.local file',
    setAdminUsernamePassword: 'Set ADMIN_USERNAME and ADMIN_PASSWORD',

    // Aarti Experience Page
    loadingAartiSession: 'Loading aarti session...',
    sessionNotFound: 'Session Not Found',
    sessionNotFoundMessage: 'The aarti session you\'re looking for doesn\'t exist.',

    // Auth
    welcome: 'Welcome',
    loginToAccess: 'Login to access Bhakti Sagar',
    enterOtpSentTo: 'Enter OTP sent to {mobile}',
    mobileNumber: 'Mobile Number',
    sendOtp: 'Send OTP',
    otp: 'OTP',
    verifyOtp: 'Verify OTP',
    register: 'Register',
    registerAndLogin: 'Register & Login',
    login: 'Login',
    yourName: 'Your Name',
    enterName: 'Enter your name',
    enterValidMobile: 'Please enter a valid 10-digit mobile number',
    changeNumber: 'Change Number',
    devUseOtp: '(For development: Use 123456)',
    pleaseEnterName: 'Please enter your name and OTP',
    verificationFailed: 'Verification failed',
    failedToSendOtp: 'Failed to send OTP',
    somethingWentWrong: 'Something went wrong',

    // Profile
    myProfile: 'My Profile',
    myFavorites: 'My Favorites',
    noFavoritesYet: 'You haven\'t added any favorites yet',
    exploreContent: 'Explore Content',
    joined: 'Joined',
    role: 'Role',
    admin: 'Admin',
    user: 'User',

    // Admin Users
    userManagement: 'User Management',
    totalUsers: 'Total Users',
    searchUsers: 'Search by name or mobile...',
    noUsersFound: 'No users found',
    userId: 'User ID',
    name: 'Name',
    mobile: 'Mobile',
    joinedDate: 'Joined Date',
  },

  gu: {
    // Common
    home: 'ઘર',
    search: 'શોધો',
    loading: 'લોડ થઈ રહ્યું છે...',
    error: 'ભૂલ',
    success: 'સફળતા',
    cancel: 'રદ કરો',
    save: 'સેવ કરો',
    delete: 'ડિલીટ કરો',
    edit: 'એડિટ કરો',
    create: 'બનાવો',
    back: 'પાછા',
    goBack: 'પાછા જાઓ',
    viewAll: 'બધું જુઓ',
    noResults: 'કોઈ પરિણામ મળ્યા નથી',
    actions: 'કાર્યો',

    // Header/Navigation
    siteTitle: 'ભક્તિ સાગર',
    siteSubtitle: 'તમારો દૈનિક ભક્તિ ખોરાક',

    // Homepage
    heroTitle: 'પવિત્ર ભક્તિ સામગ્રીનો ખજાનો',
    heroSubtitle: 'ભક્તિ સાગર',
    heroDescription: 'હજારો પ્રામાણિક ભજન, આરતી, મંત્ર અને શ્લોક સાથે તમારી આધ્યાત્મિક યાત્રાને સમૃદ્ધ બનાવો। અમારા વિશાળ સંગ્રહમાંથી દૈનિક પ્રેરણા મેળવો।',
    categoriesTitle: 'ભક્તિની વિવિધતા',
    categoriesDescription: 'વિવિધ પ્રકારની આધ્યાત્મિક સામગ્રી શોધો',
    featuresTitle: 'ભક્તિ સાગર કેમ પસંદ કરો?',
    featuresDescription: 'તમારી આધ્યાત્મિક જરૂરિયાતો માટે સંપૂર્ણ સમાધાન',
    latestContentTitle: 'નવીનતમ સામગ્રી',
    latestContentDescription: 'તાજેતરમાં ઉમેરાયેલી ભક્તિ સામગ્રી જુઓ',

    // Homepage Stats
    devotionalContent: 'ભક્તિ સામગ્રી',
    available: 'ઉપલબ્ધ',

    // Features
    featureRichLibraryTitle: 'સમૃદ્ધ પુસ્તકાલય',
    featureRichLibraryDesc: 'હજારો પ્રામાણિક ભક્તિ સામગ્રી',
    featureCommunityTitle: 'સમુદાય સંચાલિત',
    featureCommunityDesc: 'ભક્તિ નિષ્ણાતો દ્વારા પસંદ કરેલી સામગ્રી',
    featureDailyUpdatesTitle: 'દૈનિક અપડેટ',
    featureDailyUpdatesDesc: 'દરરોજ નવી આધ્યાત્મિક સામગ્રી',

    // Category Page
    backToHome: 'હોમ પર પાછા જાઓ',
    content: 'સામગ્રી',
    otherCategories: 'અન્ય કેટેગરીઓ',
    contentComingSoon: 'જલ્દીથી આ કેટેગરીમાં નવી સામગ્રી ઉમેરવામાં આવશે.',
    exploreOtherCategories: 'અન્ય કેટેગરીઓ પર અન્વેષણ કરો',
    viewAllCategories: 'બધી કેટેગરીઓ જુઓ',

    // Content Page
    publishedOn: 'પ્રકાશિત:',
    tags: 'ટેગ્સ',
    viewAllContent: 'બધી સામગ્રી જુઓ',
    moreSameCategory: 'આ જ કેટેગરીની વધુ સામગ્રી',
    viewAllContentHome: 'બધી સામગ્રી જુઓ',
    share: 'શેર કરો',
    mainContent: 'મુખ્ય સામગ્રી',

    // Footer
    footerDescription: 'હિન્દુ ધર્મની પવિત્ર ભક્તિ સામગ્રીનો સંગ્રહ. ભજન, આરતી, મંત્ર અને શ્લોક દ્વારા તમારી આધ્યાત્મિક યાત્રાને આગળ વધારો અને દિવ્યતાનો અનુભવ કરો.',
    newsletter: 'દૈનિક પ્રેરણા મેળવો',
    newsletterPlaceholder: 'તમારો ઈમેઈલ દાખલ કરો',
    subscribe: 'સબ્સ્ક્રાઈબ કરો',
    subscribeSuccess: 'આભાર! તમે સફળતાપૂર્વક સબ્સ્ક્રાઈબ થયા છો.',
    categoriesFooter: 'કેટેગરીઓ',
    aboutFooter: 'વિશે',
    connectWith: 'અમારી સાથે જોડાઓ',
    copyright: '© 2024 ભક્તિ સાગર. બધા અધિકારો સુરક્ષિત.',
    madeWithLove: 'ભક્તિભાવથી બનાવેલ ❤️',

    // Admin Panel
    adminPanel: 'એડમિન પેનલ',
    viewWebsite: 'વેબસાઈટ જુઓ',
    loggedInAs: 'admin તરીકે લોગ ઇન',
    logout: 'લોગ આઉટ',
    dashboard: 'ડેશબોર્ડ',
    newContent: 'નવી સામગ્રી',
    allContent: 'બધી સામગ્રી',
    categoryManagement: 'કેટેગરી વ્યવસ્થાપન',
    manageDevotionalContent: 'ભક્તિ સામગ્રી પ્રબંધન',

    // Admin Dashboard
    totalContent: 'કુલ સામગ્રી',
    totalCategories: 'કુલ કેટેગરીઓ',
    contentThisMonth: 'આ મહિનાની સામગ્રી',
    quickActions: 'ઝડપી ક્રિયાઓ',
    addNewContent: 'નવી સામગ્રી ઉમેરો',
    viewAllContentAdmin: 'બધી સામગ્રી જુઓ',
    manageCategoriesAction: 'કેટેગરી વ્યવસ્થાપન',
    categoryDistribution: 'કેટેગરી અનુસાર વિતરણ',
    recentContent: 'તાજેતરની સામગ્રી',
    performanceInsights: 'પ્રદર્શન અંતર્દૃષ્ટિ',
    avgContentPerCategory: 'કેટેગરી દીઠ સરેરાશ સામગ્રી',
    avgPerWeek: 'સપ્તાહ દીઠ સરેરાશ (આ મહિને)',
    activeCategories: 'સક્રિય કેટેગરીઓ',
    noContentYet: 'હજુ સુધી કોઈ સામગ્રી ઉપલબ્ધ નથી',

    // Content Management
    contentManagement: 'સામગ્રી વ્યવસ્થાપન',
    searchPlaceholder: 'શીર્ષક, વર્ણન અથવા ટેગ્સમાં શોધો...',
    allCategories: 'બધી કેટેગરીઓ',
    clearFilters: 'ફિલ્ટર સાફ કરો',
    noContentFound: 'કોઈ સામગ્રી મળી નથી',
    createNewContent: 'નવી સામગ્રી બનાવો',
    editContent: 'સામગ્રી એડિટ કરો',
    deleteContent: 'સામગ્રી ડિલીટ કરો',
    confirmDelete: 'ડિલીટની પુષ્ટિ કરો',
    deleteConfirmMessage: 'શું તમે ખરેખર આ સામગ્રી ડિલીટ કરવા માંગો છો?',
    contentDeleted: 'સામગ્રી સફળતાપૂર્વક ડિલીટ થઈ',
    tryChangingFilters: 'ફિલ્ટર બદલવા પ્રયાસ કરો',
    startByAddingContent: 'સામગ્રી ઉમેરવાથી શરૂ કરો',

    // Content Form
    contentTitle: 'શીર્ષક',
    titlePlaceholder: 'સામગ્રીનું શીર્ષક દાખલ કરો',
    contentDescription: 'વર્ણન',
    descriptionPlaceholder: 'સામગ્રીનું સંક્ષિપ્ત વર્ણન',
    selectCategory: 'કેટેગરી પસંદ કરો',
    contentBody: 'સામગ્રી',
    contentTags: 'ટેગ્સ',
    tagsPlaceholder: 'ટેગ્સને કોમા વડે અલગ કરો',
    publishedDate: 'પ્રકાશન તારીખ',
    interactions: 'પ્રતિક્રિયાઓ',
    saveContent: 'સામગ્રી સેવ કરો',
    contentSaved: 'સામગ્રી સફળતાપૂર્વક સેવ થઈ',
    contentUpdated: 'સામગ્રી સફળતાપૂર્વક અપડેટ થઈ',
    createAndPublishContent: 'સામગ્રી બનાવવા અને પ્રકાશિત કરવા',

    // Category Management
    categories: 'કેટેગરીઓ',
    categoryName: 'કેટેગરી નામ',
    categoryLabel: 'કેટેગરી લેબલ',
    categoryDescription: 'કેટેગરી વર્ણન',
    categoryIcon: 'કેટેગરી આઇકન',
    categoryColor: 'કેટેગરી રંગ',
    addCategory: 'કેટેગરી ઉમેરો',
    editCategory: 'કેટેગરી એડિટ કરો',
    deleteCategory: 'કેટેગરી ડિલીટ કરો',
    categorySaved: 'કેટેગરી સફળતાપૂર્વક સેવ થઈ',
    categoryUpdated: 'કેટેગરી સફળતાપૂર્વક અપડેટ થઈ',
    categoryDeleted: 'કેટેગરી સફળતાપૂર્વક ડિલીટ થઈ',

    // Validation Messages
    titleRequired: 'શીર્ષક આવશ્યક છે',
    descriptionRequired: 'વર્ણન આવશ્યક છે',
    categoryRequired: 'શ્રેણી આવશ્યક છે',
    contentRequired: 'સામગ્રી આવશ્યક છે',
    tagsRequired: 'ઓછામાં ઓછો એક ટેગ આવશ્યક છે',
    nameRequired: 'નામ આવશ્યક છે',
    labelRequired: 'લેબલ આવશ્યક છે',
    iconRequired: 'આઇકન આવશ્યક છે',
    colorRequired: 'રંગ આવશ્યક છે',

    // Additional Admin Keys
    slug: 'સ્લગ',
    slugRequired: 'સ્લગ આવશ્યક છે',
    publishedDateRequired: 'પ્રકાશન તારીખ આવશ્યક છે',

    // Media upload
    mediaFiles: 'મીડિયા ફાઇલો',
    uploadMedia: 'મીડિયા અપલોડ કરો',
    dragDropFiles: 'ફાઇલોને યહાં ખેંચો અથવા ફાઇલ પસંદ કરવા ક્લિક કરો',
    chooseFiles: 'ફાઇલો પસંદ કરો',
    maxFileSize: 'અધિકતમ 50MB પ્રતિ ફાઇલ',
    supportedFormats: 'સમર્થિત: ચિત્ર, ઑડિયો, વીડિયો',
    uploadingFile: 'અપલોડ હો રહ્યું છે...',
    uploadFailed: 'અપલોડ અસફળ',
    mediaUploaded: 'મીડિયા સફળતાપૂર્વક અપલોડ હોય છે',
    deleteMedia: 'મીડિયા હટાવો',
    copyUrl: 'URL કૉપી કરો',
    fileSize: 'ફાઇલ સાઇઝ',
    format: 'ફૉર્મેટ',
    dimensions: 'આયામ',
    duration: 'અવધિ',

    // Aarti Management
    aartiManagement: 'ભક્તિ સત્ર પ્રબંધન',
    totalSessions: 'કુલ સત્ર',
    filtered: 'ફિલ્ટર કરવામાં',
    createAartiSession: 'ભક્તિ સત્ર બનાવવા',
    totalAartiSessions: 'કુલ ભક્તિ સત્ર',
    totalImages: 'કુલ છવિઓ',
    totalDuration: 'કુલ અવધિ',
    searchAartiSessions: 'ભક્તિ સત્ર શોધવા',
    clear: 'સાફ કરવા',
    noAartiSessions: 'કોઈ ભક્તિ સત્ર નથી',
    noSessionsFound: 'કોઈ સત્ર નથી મળ્યું',
    startByCreatingFirstSession: 'પહેલા સત્ર બનાવવાથી શરૂ કરવા',
    tryAdjustingSearchCriteria: 'શોધ ક્રિતીઓ સમાયોજન કરવાનો પ્રયાસ',
    createFirstSession: 'પહેલા સત્ર બનાવવા',
    active: 'સક્રિય',
    inactive: 'અસક્રિય',
    noDescriptionProvided: 'કોઈ વર્ણન નથી પ્રદાન કરવામાં',
    images: 'છવિઓ',
    previewAarti: 'ભક્તિ સત્ર પૂર્વાવલોકન',
    editSession: 'સત્ર સંપાદિત કરવા',
    deleteSession: 'સત્ર હટાવવા',
    deleteAartiSession: 'ભક્તિ સત્ર હટાવવા',
    deleteAartiConfirmMessage: 'શું તમે વાસ્તવમાં "{title}" ને હટાવવા માંગો છો? આ ક્રિયા પાછી કરી શકાશે નહીં।',
    actionCannotBeUndone: 'કાર્ય વાતલીક્ષાની વાતલીક્ષામાં નથી',
    deleting: 'હટાવવાનો કાર્ય',

    // Aarti Create/Edit
    backToAartiManagement: 'ભક્તિ સત્ર પ્રબંધન પર વાતલીક્ષા',
    createNewAartiSession: 'નવી ભક્તિ સત્ર બનાવવા',
    editAartiSession: 'ભક્તિ સત્ર સંપાદિત કરવા',
    correctFollowingErrors: 'પછીની ત્રિક્ષાઓ સાચા કરવા',
    basicInformation: 'આધારભૂત જાણ',
    title: 'શીર્ષક',
    status: 'સ્થિતિ',
    description: 'વર્ણન',
    lyricsOptional: 'લિરિક્સ વપરાશકારી',
    audioFileRequired: 'ઑડિયો ફાઇલ જરૂરી છે',
    audioUploadInstructions: 'ઑડિયો ફાઇલ અપલોડવા માટે નિર્દેશાઓ',
    godImagesOptional: 'ગોદ છવિઓ વપરાશકારી',
    godImagesUploadInstructions: 'ગોદ છવિઓ અપલોડવા માટે નિર્દેશાઓ',
    creating: 'બનાવવા',
    updating: 'અપડેટ કરવા',

    // Aarti Experience
    interactiveExperience: 'ઇન્ટરેક્ટિવ અનુભવ',
    sacredAudio: 'દિવ્ય ઑડિયો',
    mobileFriendly: 'મોબાઇલ ફ્રેનડલી',
    authenticRituals: 'દિવ્ય પ્રક્રિયાઓ',

    // Virtual Aarti Section
    virtualAartiExperience: 'વર્ચ્યુઅલ આરતી અનુભવ 🪔',
    virtualAartiDescription: 'અમારા ઇન્ટરેક્ટિવ વર્ચ્યુઅલ આરતી સેશનો દ્વારા દિવ્ય કૃપાનો અનુભવ કરો। પવિત્ર દિવો ચલાવો અને આધ્યાત્મિક શક્તિ સાથે જોડાઓ।',
    interactiveDiyaMovement: 'ઇન્ટરેક્ટિવ દિવો હલચલ',
    interactiveDiyaDescription: 'માઉસ અથવા ટચ સાથે તમારા પસંદ કરેલા દેવતાની આસપાસ પવિત્ર દિવો ફેરવો',
    sacredAudioExperience: 'પવિત્ર ઑડિયો અનુભવ',
    sacredAudioDescription: 'સંપૂર્ણ ઑડિયો નિયંત્રણ સાથે પ્રમાણિક આરતી ગીતો સાંભળો',
    visualEffects: 'દૃશ્ય પ્રભાવો',
    visualEffectsDescription: 'સ્પાર્કલ્સ, ગ્લો ઇફેક્ટ્સ અને ઉત્સવ એનિમેશનનો આનંદ લો',
    mobileFriendlyDescription: 'ટચ સપોર્ટ સાથે મોબાઇલ ઉપકરણો માટે અનુકૂલિત',
    startVirtualAarti: 'વર્ચ્યુઅલ આરતી શરૂ કરો',
    hanumanAartiExample: 'ભગવાન હનુમાન જીની આરતી',

    // Aarti Page
    loadingAartiSessions: 'આરતી સત્રો લોડ થઈ રહ્યા છે...',
    virtualAarti: 'વર્ચ્યુઅલ આરતી 🪔',
    aartiPageDescription: 'અમારા ઇન્ટરેક્ટિવ વર્ચ્યુઅલ આરતી સેશનો દ્વારા દિવ્ય કૃપાનો અનુભવ કરો। તમારા પસંદીદા દેવતાને પસંદ કરો અને પવિત્ર દિવો સાથે આરતી કરો।',
    aartiSessions: 'આરતી સત્રો',
    noAartiSessionsAvailable: 'હાલમાં કોઈ આરતી સત્રો ઉપલબ્ધ નથી',
    aarti: 'આરતી',
    startAarti: 'આરતી શરૂ કરો',
    gainSpiritualExperience: 'આધ્યાત્મિક અનુભવ મેળવો',
    connectWithDivine: 'અમારા ઇન્ટરેક્ટિવ વર્ચ્યુઅલ આરતી અનુભવ દ્વારા દિવ્ય સાથે જોડાઓ। સ્ક્રીન પર પવિત્ર દિવો ચલાવો અને આધ્યાત્મિક શક્તિ અનુભવો।',

    // Aarti Experience Page
    backToAartiSessions: 'આરતી સત્રોમાં પાછા જાઓ',
    chooseImage: 'છબી પસંદ કરો',
    chooseGodGoddessImage: 'ભગવાન/દેવીની છબી પસંદ કરો',
    noImageSelected: 'કોઈ છબી પસંદ કરેલ નથી',
    audioControls: 'ઑડિયો નિયંત્રણ',
    volume: 'અવાજ',
    howToPerformAarti: 'આરતી કેવી રીતે કરવી',
    clickPlayToStart: 'આરતી ઑડિયો શરૂ કરવા માટે પ્લે પર ક્લિક કરો',
    moveMouseOrFinger: 'દિવો નિયંત્રિત કરવા માટે તમારા માઉસ અથવા આંગળી ચલાવો',
    moveDiyaInCircles: 'દેવતાની ઉપર દિવો ગોળાકાર ચલાવો',
    watchSparklesAndFeel: 'ચમક જુઓ અને દિવ્ય શક્તિ અનુભવો',
    aartiComplete: 'આરતી પૂર્ણ!',
    divineBlessingsMessage: 'દિવ્ય આશીર્વાદ તમારી સાથે રહો। તમારી આરતી સફળતાપૂર્વક પૂર્ણ થઈ છે।',
    performAgain: 'ફરી કરો',
    blessed: 'આશીર્વાદ!',
    yourAartiCompleted: 'તમારી આરતી પૂર્ણ થઈ છે',

    // Admin Aarti Management
    loadingAartiSessionsAdmin: 'આરતી સત્રો લોડ થઈ રહ્યા છે...',
    totalSessionsFiltered: 'કુલ સત્રો: {total}, ફિલ્ટર કરેલા: {filtered}',
    searchAartiSessionsAdmin: 'આરતી સત્રો શોધો...',

    // Admin Pages Additional
    manageCategories: 'કેટેગરીઝ સંચાલિત કરો',
    adjustSearchCriteria: 'તમારા શોધ માપદંડ સમાયોજિત કરીને ફરીથી પ્રયાસ કરો',
    addFirstContent: 'તમારી પ્રથમ ભક્તિ સામગ્રી ઉમેરીને શરૂઆત કરો',
    contentNotFound: 'સામગ્રી મળી નથી',
    contentNotExistMessage: 'આ સામગ્રી અસ્તિત્વમાં નથી અથવા ડિલીટ કરવામાં આવી છે।',
    editAndUpdateContent: 'સામગ્રી સંપાદિત કરો અને અપડેટ કરો',
    slugLabel: 'સ્લગ (URL) *',
    createNewContentMessage: 'નવી ભક્તિ સામગ્રી બનાવો અને પ્રકાશિત કરો',

    // Admin Categories Page
    categoryManagementDescription: 'સામગ્રી શ્રેણીઓ ઉમેરો, સંપાદિત કરો અને સંચાલિત કરો',
    noCategoriesFound: 'કોઈ કેટેગરીઝ મળી નથી',
    addFirstCategory: 'તમારી પ્રથમ કેટેગરી બનાવીને શરૂઆત કરો',
    errorSavingCategory: 'કેટેગરી સેવ કરવામાં ભૂલ',
    errorDeletingCategory: 'કેટેગરી ડિલીટ કરવામાં ભૂલ',
    deleteCategoryWarning: 'કેટેગરી "{category}" ડિલીટ કરવાથી તમામ સંબંધિત સામગ્રી પણ હટાવાઈ જશે।',
    colorBlue: 'વાદળી',
    colorOrange: 'નારંગી',
    colorRed: 'લાલ',
    colorPurple: 'જાંબલી',
    colorGreen: 'લીલો',
    colorYellow: 'પીળો',
    colorPink: 'ગુલાબી',
    colorIndigo: 'જાંબુડી',

    // Admin Login Page
    wrongUsernamePassword: 'ખોટું વપરાશકર્તા નામ અથવા પાસવર્ડ',
    loginError: 'લોગિન ભૂલ આવી',
    adminLogin: 'એડમિન લોગિન',
    loginToAccessAdmin: 'એડમિન પેનલ એક્સેસ કરવા માટે લોગિન કરો',
    username: 'વપરાશકર્તા નામ',
    password: 'પાસવર્ડ',
    loggingIn: 'લોગિન થઈ રહ્યું છે...',
    loginInformation: 'લોગિન માહિતી:',
    usernamePasswordLoadedFromEnv: 'વપરાશકર્તા નામ અને પાસવર્ડ .env.local ફાઇલમાંથી લોડ થાય છે',
    setAdminUsernamePassword: 'ADMIN_USERNAME અને ADMIN_PASSWORD સેટ કરો',

    // Aarti Experience Page
    loadingAartiSession: 'આરતી સત્ર લોડ થઈ રહ્યું છે...',
    sessionNotFound: 'સત્ર મળ્યું નથી',
    sessionNotFoundMessage: 'તમે જે આરતી સત્ર શોધી રહ્યા છો તે અસ્તિત્વમાં નથી।',

    // Auth
    welcome: 'સ્વાગત છે',
    loginToAccess: 'ભક્તિ સાગરમાં પ્રવેશ કરવા માટે લોગ ઇન કરો',
    enterOtpSentTo: '{mobile} પર મોકલેલ OTP દાખલ કરો',
    mobileNumber: 'મોબાઇલ નંબર',
    sendOtp: 'OTP મોકલો',
    otp: 'OTP',
    verifyOtp: 'OTP ચકાસો',
    register: 'રજીસ્ટર કરો',
    registerAndLogin: 'રજીસ્ટર અને લોગ ઇન',
    login: 'લોગ ઇન',
    yourName: 'તમારું નામ',
    enterName: 'તમારું નામ દાખલ કરો',
    enterValidMobile: 'કૃપા કરીને માન્ય 10-અંકનો મોબાઇલ નંબર દાખલ કરો',
    changeNumber: 'નંબર બદલો',
    devUseOtp: '(વિકાસ માટે: 123456 નો ઉપયોગ કરો)',
    pleaseEnterName: 'કૃપા કરીને તમારું નામ અને OTP દાખલ કરો',
    verificationFailed: 'ચકાસણી નિષ્ફળ',
    failedToSendOtp: 'OTP મોકલવામાં નિષ્ફળ',
    somethingWentWrong: 'કંઈક ખોટું થયું',

    // Profile
    myProfile: 'મારી પ્રોફાઇલ',
    myFavorites: 'મારી મનપસંદ સામગ્રી',
    noFavoritesYet: 'તમે હજી સુધી કોઈ મનપસંદ ઉમેર્યું નથી',
    exploreContent: 'સામગ્રી અન્વેષણ કરો',
    joined: 'જોડાયા',
    role: 'ભૂમિકા',
    admin: 'એડમિન',
    user: 'વપરાશકર્તા',

    // Admin Users
    userManagement: 'વપરાશકર્તા વ્યવસ્થાપન',
    totalUsers: 'કુલ વપરાશકર્તાઓ',
    searchUsers: 'નામ અથવા મોબાઇલ દ્વારા શોધો...',
    noUsersFound: 'કોઈ વપરાશકર્તાઓ મળ્યા નથી',
    userId: 'વપરાશકર્તા ID',
    name: 'નામ',
    mobile: 'મોબાઇલ',
    joinedDate: 'જોડાયા તારીખ',
  },
};

export function getTranslation(language: Language): Translations {
  return translations[language] || translations.hi;
} 