/**
 * PROJECT EXPO 2027 - Arifa Institute of Technology, Nagapattinam
 * Google Apps Script Backend API + Google Sheets Database
 *
 * Existing spreadsheet tabs:
 *  1. TEAM_REGISTRATIONS
 *  2. STUDENT_DATABASE
 *  3. EVENT_DASHBOARD
 *
 * Security:
 *  - Admin credentials are NEVER hardcoded. Set them via setupAdminCredentials()
 *    or Project Settings -> Script Properties.
 *  - Public endpoints never expose Registrations or TeamMembers PII.
 *  - All Admin actions require a server-verified HMAC-SHA256 session token.
 */

var SHEET_NAMES = {
  REGISTRATIONS: 'TEAM_REGISTRATIONS',
  TEAM_MEMBERS: 'STUDENT_DATABASE',
  EVENT_SETTINGS: 'EVENT_DASHBOARD',
};

var REGISTRATIONS_HEADERS = [
  'Registration ID',
  'Submission Date',
  'Team Name',
  'Project Title',
  'Category',
  'Project Description',
  'Team Leader',
  'Member Count',
  'School Name',
  'District',
  'Teacher Name',
  'Teacher Phone',
  'Registration Status',
  'Project Requirements',
];

var TEAM_MEMBERS_HEADERS = [
  'Registration ID',
  'Student Name',
  'Class',
  'School Name',
  'Phone',
  'Email',
];

var EVENT_SETTINGS_HEADERS = [
  'Event Name',
  'Event Date',
  'College Name',
  'Venue',
  'Registration Deadline',
  'Contact Number',
  'Prize Details',
];

var PROP_KEYS = {
  ADMIN_USER: 'ADMIN_USERNAME',
  ADMIN_HASH: 'ADMIN_PASSWORD_HASH',
  ADMIN_SALT: 'ADMIN_PASSWORD_SALT',
  TOKEN_SECRET: 'ADMIN_TOKEN_SECRET',
  CATEGORIES_JSON: 'EXPO_CATEGORIES_JSON',
  EXTENDED_SETTINGS_JSON: 'EXPO_EXTENDED_SETTINGS_JSON',
};

var DEFAULT_SETTINGS = {
  eventName: 'PROJECT EXPO 2027',
  tagline: 'DREAM • INNOVATE • CREATE',
  eventDate: '21 January 2027',
  eventIsoDate: '2027-01-21T09:00:00+05:30',
  collegeName: 'Arifa Institute of Technology',
  venue: 'Arifa Institute of Technology Campus, Block-1 & AIIC Arena',
  address: 'Esanoor, Keezhaiyur (PO), Nagapattinam (DT), Tamil Nadu, South India - 609304',
  registrationDeadline: '20 January 2027',
  contactNumber: '+91 99944 45396',
  whatsappNumber: '919994445396',
  email: 'contact@aitech.org.in',
  websiteUrl: 'https://arifatech.edu.in/',
  prizeDetails:
    'Exciting Cash Prizes for Winning Teams + Merit Trophies & Certificates for All Eligible Participants',
  certificateNote: 'Official Participation Certificate for Every Eligible Student (Classes 10, 11 & 12)',
};

var DEFAULT_CATEGORIES = [
  {
    id: 'science-projects',
    name: 'Science Projects',
    description:
      'Working scientific models, physics/chemistry experiments, renewable energy demonstrators, and environmental solutions built from core scientific principles.',
    guidelines: [
      'Demonstrate a clear hypothesis, scientific principle, or real-world problem.',
      'Working physical models, charts, or safe live demonstrations are strongly encouraged.',
      'Hazardous chemicals, open flames, or unsafe pressurized setups are not permitted.',
    ],
    evaluationCriteria: [
      'Scientific accuracy & conceptual clarity (30%)',
      'Originality & experimental approach (25%)',
      'Working model quality & demonstration (25%)',
      'Real-world impact & Q&A response (20%)',
    ],
    iconName: 'Atom',
    isProposed: true,
  },
  {
    id: 'ai-ml',
    name: 'Artificial Intelligence and Machine Learning',
    description:
      'Intelligent applications using computer vision, natural language tools, predictive analytics, or AI-assisted learning and healthcare tools.',
    guidelines: [
      'Teams may bring laptops, tablets, or pre-trained models running locally or via cloud.',
      'Clearly explain the dataset, model logic, and problem solved rather than generic prompts.',
      'Live demo or recorded fallback video is recommended in case of offline hall conditions.',
    ],
    evaluationCriteria: [
      'Problem relevance & AI suitability (30%)',
      'Technical implementation & dataset understanding (30%)',
      'Accuracy, usability & live demo (20%)',
      'Ethics, novelty & presentation clarity (20%)',
    ],
    iconName: 'BrainCircuit',
    isProposed: true,
  },
  {
    id: 'robotics-automation',
    name: 'Robotics and Automation',
    description:
      'Autonomous bots, line followers, obstacle avoiders, smart agricultural rovers, robotic arms, and automated mechanical systems.',
    guidelines: [
      'Robots must operate safely within a tabletop or standard floor demonstration zone.',
      'Use battery-powered supplies (12V or below recommended) with proper wiring insulation.',
      'Bring spare batteries, chargers, and basic repair tools on expo day.',
    ],
    evaluationCriteria: [
      'Mechanical build & electronics reliability (30%)',
      'Automation logic & precision (30%)',
      'Innovation & real-life utility (20%)',
      'Live task execution & team explanation (20%)',
    ],
    iconName: 'Bot',
    isProposed: true,
  },
  {
    id: 'iot-smart-devices',
    name: 'IoT and Smart Devices',
    description:
      'Sensor-driven connected hardware using Arduino, ESP32, or Raspberry Pi for smart homes, water management, disaster alerts, and precision farming.',
    guidelines: [
      'Include live sensor readings via serial monitor, LCD, mobile dashboard, or web UI.',
      'Bring your own power bank or standard 230V adapter (extension support provided at stalls).',
      'Explain hardware architecture, sensor calibration, and connectivity flow.',
    ],
    evaluationCriteria: [
      'Hardware-software integration (30%)',
      'Sensor reliability & live output (25%)',
      'Practical usefulness for society/campus (25%)',
      'Cost-effectiveness & presentation (20%)',
    ],
    iconName: 'Cpu',
    isProposed: true,
  },
  {
    id: 'software-web-apps',
    name: 'Software and Web Applications',
    description:
      'Full-stack web platforms, mobile apps, educational tools, productivity software, and community portals solving student or civic challenges.',
    guidelines: [
      'Applications must be interactive and demonstrable on a team laptop or mobile device.',
      'Show clean UI/UX design, core workflows, and data handling.',
      'Original student-built code is required; clearly credit any open-source libraries used.',
    ],
    evaluationCriteria: [
      'User experience & interface design (25%)',
      'Functionality & technical depth (30%)',
      'Problem-solving value & scalability (25%)',
      'Code understanding & demo quality (20%)',
    ],
    iconName: 'Code2',
    isProposed: true,
  },
  {
    id: 'innovative-engineering',
    name: 'Innovative Engineering Projects',
    description:
      'Cross-disciplinary prototypes in sustainable infrastructure, assistive technology, smart transport, green energy, and frugal engineering.',
    guidelines: [
      'Focus on practical engineering design, structural strength, or sustainable materials.',
      'Include a concise poster or slide explaining cost, materials, and societal benefit.',
      'Prototypes should fit comfortably within the allotted exhibition desk space.',
    ],
    evaluationCriteria: [
      'Engineering design & feasibility (30%)',
      'Creativity & multidisciplinary thinking (25%)',
      'Prototype craftsmanship & safety (25%)',
      'Social/environmental relevance (20%)',
    ],
    iconName: 'Cog',
    isProposed: true,
  },
];

/**
 * Run this function ONCE from the Apps Script Editor to initialize all 3 sheets
 * with headers and default EventSettings.
 */
function initializeDatabase() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSheetWithHeaders_(ss, SHEET_NAMES.REGISTRATIONS, REGISTRATIONS_HEADERS);
  ensureSheetWithHeaders_(ss, SHEET_NAMES.TEAM_MEMBERS, TEAM_MEMBERS_HEADERS);
  var settingsSheet = ensureSheetWithHeaders_(
    ss,
    SHEET_NAMES.EVENT_SETTINGS,
    EVENT_SETTINGS_HEADERS,
  );

  if (settingsSheet.getLastRow() < 2) {
    settingsSheet.appendRow([
      DEFAULT_SETTINGS.eventName,
      DEFAULT_SETTINGS.eventDate,
      DEFAULT_SETTINGS.collegeName,
      DEFAULT_SETTINGS.venue,
      DEFAULT_SETTINGS.registrationDeadline,
      DEFAULT_SETTINGS.contactNumber,
      DEFAULT_SETTINGS.prizeDetails,
    ]);
  }

  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty(PROP_KEYS.CATEGORIES_JSON)) {
    props.setProperty(PROP_KEYS.CATEGORIES_JSON, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!props.getProperty(PROP_KEYS.TOKEN_SECRET)) {
    props.setProperty(PROP_KEYS.TOKEN_SECRET, Utilities.getUuid() + Utilities.getUuid());
  }
  Logger.log('Database initialized successfully.');
}

/**
 * Run this helper ONCE from the Apps Script Editor after replacing the
 * temporary password string, then clear the literal from the editor before saving!
 * Alternatively, set ADMIN_USERNAME, ADMIN_PASSWORD_HASH, ADMIN_PASSWORD_SALT,
 * and ADMIN_TOKEN_SECRET in Project Settings -> Script Properties.
 */
function setupAdminCredentials(username, plainPassword) {
  if (!username || !plainPassword || String(plainPassword).length < 10) {
    throw new Error('Provide a valid username and a strong password (min 10 characters).');
  }
  var salt = Utilities.getUuid();
  var hash = computeSha256Hex_(salt + ':' + plainPassword);
  var props = PropertiesService.getScriptProperties();
  props.setProperty(PROP_KEYS.ADMIN_USER, String(username).trim());
  props.setProperty(PROP_KEYS.ADMIN_SALT, salt);
  props.setProperty(PROP_KEYS.ADMIN_HASH, hash);
  if (!props.getProperty(PROP_KEYS.TOKEN_SECRET)) {
    props.setProperty(PROP_KEYS.TOKEN_SECRET, Utilities.getUuid() + Utilities.getUuid());
  }
  Logger.log('Admin credentials securely hashed and saved in Script Properties.');
}

/**
 * Public GET endpoint: returns only non-sensitive EventSettings & Categories.
 */
function doGet(e) {
  try {
    var action = (e && e.parameter && e.parameter.action) || 'getPublicConfig';
    if (action !== 'getPublicConfig') {
      return jsonError_('Unsupported GET action.', 'UNSUPPORTED_ACTION');
    }
    return jsonOk_({
      settings: getStoredEventSettings_(),
      categories: getStoredCategories_(),
    });
  } catch (err) {
    return jsonError_(err.message || 'Server error.', 'SERVER_ERROR');
  }
}

/**
 * Unified POST endpoint for registration & authenticated admin operations.
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonError_('Missing request body.', 'EMPTY_BODY');
    }
    var body = JSON.parse(e.postData.contents);
    var action = body.action;

    if (action === 'registerTeam') {
      return handleRegisterTeam_(body.payload || {});
    }
    if (action === 'adminLogin') {
      return handleAdminLogin_(body.username, body.password);
    }

    // All subsequent actions require valid server-verified Admin token
    var adminSession = requireAdminSession_(body.token);
    if (!adminSession) {
      return jsonError_('Unauthorized or expired admin session.', 'UNAUTHORIZED');
    }

    if (action === 'adminGetDashboard') {
      return handleAdminGetDashboard_();
    }
    if (action === 'adminUpdateStatus') {
      return handleAdminUpdateStatus_(body.registrationId, body.status);
    }
    if (action === 'adminSaveCategories') {
      return handleAdminSaveCategories_(body.categories);
    }
    if (action === 'adminSaveSettings') {
      return handleAdminSaveSettings_(body.settings);
    }

    return jsonError_('Unknown API action.', 'UNKNOWN_ACTION');
  } catch (err) {
    return jsonError_(err.message || 'Unexpected server error.', 'SERVER_ERROR');
  }
}

function handleRegisterTeam_(payload) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var regSheet = getRequiredSheet_(ss, SHEET_NAMES.REGISTRATIONS);
    var memSheet = getRequiredSheet_(ss, SHEET_NAMES.TEAM_MEMBERS);

    var categories = getStoredCategories_();
    var validCategoryNames = categories.map(function (c) {
      return c.name;
    });

    var validated = validateRegistrationPayload_(
      normalizeRegistrationPayload_(payload),
      validCategoryNames,
    );
    if (!validated.valid) {
      return jsonError_(validated.error, 'VALIDATION_ERROR');
    }

    // Duplicate protection against existing sheet data
    var regRows = regSheet.getDataRange().getValues();
    var memRows = memSheet.getDataRange().getValues();

    var normTeam = validated.data.teamName.toLowerCase();
    var normSchool = validated.data.schoolName.toLowerCase();
    var normTitle = validated.data.projectTitle.toLowerCase();
    var teacherPhone = validated.data.teacherPhone;

    for (var i = 1; i < regRows.length; i++) {
      var existingTeam = String(regRows[i][2] || '').trim().toLowerCase();
      var existingTitle = String(regRows[i][3] || '').trim().toLowerCase();
      var existingSchool = String(regRows[i][8] || '').trim().toLowerCase();
      var existingTeacherPhone = normalizePhone_(String(regRows[i][11] || ''));

      if (existingTeam === normTeam && existingSchool === normSchool) {
        logRegistrationDuplicate_('DUPLICATE_TEAM_AND_SCHOOL', regRows[i][0], ss.getId());
        return jsonError_(
          'This Team Name and School combination is already registered.',
          'DUPLICATE_TEAM_AND_SCHOOL',
        );
      }
      if (teacherPhone && existingTitle === normTitle && existingTeacherPhone === teacherPhone) {
        logRegistrationDuplicate_('DUPLICATE_PROJECT_AND_TEACHER_PHONE', regRows[i][0], ss.getId());
        return jsonError_(
          'This Project Title is already registered under the same Teacher Phone.',
          'DUPLICATE_PROJECT_AND_TEACHER_PHONE',
        );
      }
    }

    var studentDuplicate = findDuplicateStudentRecord_(validated.data.members, regRows, memRows);
    if (studentDuplicate) {
      logRegistrationDuplicate_(
        studentDuplicate.code,
        studentDuplicate.registrationId,
        ss.getId(),
      );
      return jsonError_(studentDuplicate.message, studentDuplicate.code);
    }

    var registrationToken = generateNextRegistrationToken_(regRows);
    var registrationId = registrationToken.registrationId;
    var submissionDate = new Date().toISOString();
    var status = 'Pending';

    ensureRegistrationRequirementsHeader_(regSheet);
    regSheet.appendRow([
      registrationId,
      submissionDate,
      validated.data.teamName,
      validated.data.projectTitle,
      validated.data.category,
      validated.data.projectDescription,
      validated.data.teamLeader,
      validated.data.memberCount,
      validated.data.schoolName,
      validated.data.district,
      validated.data.teacherName,
      validated.data.teacherPhone,
      status,
      validated.data.projectRequirements,
    ]);

    validated.data.members.forEach(function (m) {
      memSheet.appendRow([
        registrationId,
        m.fullName,
        m.studentClass,
        m.schoolName,
        m.phone,
        m.email,
      ]);
    });

    return jsonOk_({
      registrationId: registrationId,
      tokenNumber: registrationToken.tokenNumber,
      submissionDate: submissionDate,
      teamName: validated.data.teamName,
      projectTitle: validated.data.projectTitle,
      category: validated.data.category,
      projectDescription: validated.data.projectDescription,
      projectRequirements: validated.data.projectRequirements,
      teamLeader: validated.data.teamLeader,
      memberCount: validated.data.memberCount,
      schoolName: validated.data.schoolName,
      district: validated.data.district,
      teacherName: validated.data.teacherName,
      teacherPhone: validated.data.teacherPhone,
      status: status,
      members: validated.data.members,
    });
  } finally {
    lock.releaseLock();
  }
}

function findDuplicateStudentRecord_(newMembers, registrationRows, memberRows) {
  var activeRegistrationIds = Object.create(null);
  for (var i = 1; i < registrationRows.length; i++) {
    var registrationId = String(registrationRows[i][0] || '').trim();
    if (registrationId) activeRegistrationIds[registrationId] = true;
  }

  var incomingPhones = Object.create(null);
  var incomingEmails = Object.create(null);
  newMembers.forEach(function (member) {
    if (member.phone) incomingPhones[normalizePhone_(member.phone)] = true;
    if (member.email) incomingEmails[String(member.email).trim().toLowerCase()] = true;
  });

  for (var j = 1; j < memberRows.length; j++) {
    var existingRegistrationId = String(memberRows[j][0] || '').trim();
    // Orphaned student rows must not block a registration whose team row was deleted.
    if (!activeRegistrationIds[existingRegistrationId]) continue;

    var existingPhone = normalizePhone_(String(memberRows[j][4] || ''));
    if (existingPhone && incomingPhones[existingPhone]) {
      return {
        code: 'DUPLICATE_STUDENT_PHONE',
        message: 'A student mobile number is already registered to another team.',
        registrationId: existingRegistrationId,
      };
    }

    var existingEmail = String(memberRows[j][5] || '').trim().toLowerCase();
    if (existingEmail && incomingEmails[existingEmail]) {
      return {
        code: 'DUPLICATE_STUDENT_EMAIL',
        message: 'A student email address is already registered to another team.',
        registrationId: existingRegistrationId,
      };
    }
  }

  return null;
}

function logRegistrationDuplicate_(reason, registrationId, spreadsheetId) {
  Logger.log(
    JSON.stringify({
      event: 'registration_duplicate_blocked',
      reason: reason,
      registrationId: String(registrationId || ''),
      spreadsheetId: String(spreadsheetId || ''),
    }),
  );
}

function normalizeRegistrationPayload_(payload) {
  var source = payload || {};
  var leaderIndex = source.teamLeaderIndex;
  if (source.Team_Leader !== undefined) {
    var leaderMatch = /^Member\s+([1-3])$/i.exec(String(source.Team_Leader).trim());
    leaderIndex = leaderMatch ? Number(leaderMatch[1]) - 1 : -1;
  }

  var sourceMembers = Array.isArray(source.Members)
    ? source.Members
    : Array.isArray(source.members)
      ? source.members
      : [];

  return {
    teamName: source.Team_Name || source.teamName || '',
    projectTitle: source.Project_Title || source.projectTitle || '',
    category: source.Category || source.category || '',
    projectDescription: source.Project_Description || source.projectDescription || '',
    projectRequirements:
      source.Project_Requirements || source.projectRequirements || '',
    memberCount: source.Team_Size !== undefined ? source.Team_Size : source.memberCount,
    teamLeaderIndex: leaderIndex,
    teacherName: source.Guiding_Teacher_Name || source.teacherName || '',
    teacherPhone: source.Teacher_Mobile_Number || source.teacherPhone || '',
    district: source.School_District || source.district || '',
    schoolVillage: source.School_Village_Name || source.schoolVillage || '',
    members: sourceMembers.map(function (member) {
      var sourceMember = member || {};
      return {
        fullName: sourceMember.Full_Name || sourceMember.fullName || '',
        studentClass: sourceMember.Class || sourceMember.studentClass || '',
        schoolName: sourceMember.School_Name || sourceMember.schoolName || '',
        phone: sourceMember.Student_Mobile || sourceMember.phone || '',
        email: sourceMember.Email || sourceMember.email || '',
      };
    }),
  };
}

function validateRegistrationPayload_(payload, validCategoryNames) {
  var teamName = String(payload.teamName || '').trim();
  var projectTitle = String(payload.projectTitle || '').trim();
  var category = String(payload.category || 'Open Project / Event Activity').trim();
  var projectDescription = String(payload.projectDescription || '').trim();
  var projectRequirements = String(payload.projectRequirements || '').trim();
  var memberCount = Number(payload.memberCount);
  var teamLeaderIndex = Number(payload.teamLeaderIndex);
  var teacherName = String(payload.teacherName || '').trim();
  var teacherPhone = normalizePhone_(String(payload.teacherPhone || ''));
  var district = String(payload.district || '').trim();
  var schoolVillage = String(payload.schoolVillage || '').trim();
  var members = Array.isArray(payload.members) ? payload.members : [];

  if (teamName.length < 2) {
    return { valid: false, error: 'Team Name is required.' };
  }
  if (projectTitle.length < 4) {
    return { valid: false, error: 'Project Title is required.' };
  }
  if (projectDescription.length < 20 || projectDescription.length > 1200) {
    return { valid: false, error: 'Project Description must be 20 to 1200 characters.' };
  }
  if (projectRequirements.length > 600) {
    return { valid: false, error: 'Project Requirements cannot exceed 600 characters.' };
  }
  if ([1, 2, 3].indexOf(memberCount) === -1 || members.length !== memberCount) {
    return { valid: false, error: 'Team must contain between 1 and 3 members.' };
  }
  if (teacherName || teacherPhone) {
    if (teacherName.length < 2) {
      return { valid: false, error: 'Guiding Teacher Name is required when mentor details are provided.' };
    }
    if (!/^[6-9]\d{9}$/.test(teacherPhone)) {
      return { valid: false, error: 'Teacher Phone must be a valid 10-digit Indian mobile number.' };
    }
  }
  if (!district) {
    return { valid: false, error: 'School District is required.' };
  }
  if (!schoolVillage) {
    return { valid: false, error: 'School village name is required.' };
  }

  var cleanMembers = [];
  var seenPhones = {};
  var seenEmails = {};
  for (var i = 0; i < members.length; i++) {
    var m = members[i] || {};
    var fullName = String(m.fullName || '').trim();
    var studentClass = String(m.studentClass || '').trim();
    var schoolName = String(m.schoolName || '').trim();
    var phone = normalizePhone_(String(m.phone || ''));
    var email = String(m.email || '').trim();

    if (fullName.length < 2) {
      return { valid: false, error: 'Member ' + (i + 1) + ' Full Name is required.' };
    }
    if (['10', '11', '12'].indexOf(studentClass) === -1) {
      return { valid: false, error: 'Only Classes 10, 11, and 12 students are eligible.' };
    }
    if (schoolName.length < 3) {
      return { valid: false, error: 'Member ' + (i + 1) + ' School Name is required.' };
    }
    if (i === teamLeaderIndex && !phone) {
      return { valid: false, error: 'Team Leader mobile number is required.' };
    }
    if (phone && !/^[6-9]\d{9}$/.test(phone)) {
      return {
        valid: false,
        error: 'Member ' + (i + 1) + ' must have a valid 10-digit Indian mobile number.',
      };
    }
    if (phone && seenPhones[phone]) {
      return { valid: false, error: 'Duplicate phone numbers within the same team are not allowed.' };
    }
    if (phone) {
      seenPhones[phone] = true;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { valid: false, error: 'Member ' + (i + 1) + ' email format is invalid.' };
    }
    var normalizedEmail = email.toLowerCase();
    if (normalizedEmail && seenEmails[normalizedEmail]) {
      return { valid: false, error: 'Duplicate email addresses within the same team are not allowed.' };
    }
    if (normalizedEmail) {
      seenEmails[normalizedEmail] = true;
    }

    cleanMembers.push({
      fullName: fullName,
      studentClass: studentClass,
      schoolName: schoolName,
      phone: phone,
      email: email,
    });
  }

  if (isNaN(teamLeaderIndex) || teamLeaderIndex < 0 || teamLeaderIndex >= cleanMembers.length) {
    return { valid: false, error: 'Invalid Team Leader selection.' };
  }

  return {
    valid: true,
    data: {
      teamName: teamName,
      projectTitle: projectTitle,
      category: category,
      projectDescription: projectDescription,
      projectRequirements: projectRequirements,
      memberCount: memberCount,
      teamLeader: cleanMembers[teamLeaderIndex].fullName,
      schoolName: cleanMembers[0].schoolName,
      district: district,
      teacherName: teacherName,
      teacherPhone: teacherPhone,
      members: cleanMembers,
    },
  };
}

function handleAdminLogin_(username, password) {
  var props = PropertiesService.getScriptProperties();
  var storedUser = props.getProperty(PROP_KEYS.ADMIN_USER);
  var storedSalt = props.getProperty(PROP_KEYS.ADMIN_SALT);
  var storedHash = props.getProperty(PROP_KEYS.ADMIN_HASH);

  if (!storedUser || !storedSalt || !storedHash) {
    return jsonError_(
      'Admin credentials are not initialized in Google Apps Script Properties. Run setupAdminCredentials() in the Apps Script Editor first.',
      'ADMIN_NOT_CONFIGURED',
    );
  }

  var providedUser = String(username || '').trim();
  var providedPass = String(password || '');
  var candidateHash = computeSha256Hex_(storedSalt + ':' + providedPass);

  if (providedUser !== storedUser || !constantTimeEquals_(candidateHash, storedHash)) {
    return jsonError_('Invalid admin username or password.', 'INVALID_CREDENTIALS');
  }

  var expiresAtMs = Date.now() + 8 * 60 * 60 * 1000;
  var payloadObj = { u: storedUser, exp: expiresAtMs };
  var payloadB64 = Utilities.base64EncodeWebSafe(JSON.stringify(payloadObj));
  var sig = signTokenPayload_(payloadB64);

  return jsonOk_({
    token: payloadB64 + '.' + sig,
    expiresAt: new Date(expiresAtMs).toISOString(),
    username: storedUser,
  });
}

function requireAdminSession_(token) {
  if (!token || typeof token !== 'string' || token.indexOf('.') === -1) {
    return null;
  }
  var parts = token.split('.');
  if (parts.length !== 2) return null;

  var expectedSig = signTokenPayload_(parts[0]);
  if (!constantTimeEquals_(parts[1], expectedSig)) {
    return null;
  }

  try {
    var payloadStr = Utilities.newBlob(Utilities.base64DecodeWebSafe(parts[0])).getDataAsString();
    var payload = JSON.parse(payloadStr);
    if (!payload.exp || Date.now() > Number(payload.exp)) {
      return null;
    }
    return payload;
  } catch (err) {
    return null;
  }
}

function handleAdminGetDashboard_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var regSheet = getRequiredSheet_(ss, SHEET_NAMES.REGISTRATIONS);
  var memSheet = getRequiredSheet_(ss, SHEET_NAMES.TEAM_MEMBERS);

  var regValues = regSheet.getDataRange().getValues();
  var memValues = memSheet.getDataRange().getValues();

  var membersByReg = {};
  var classCounts = { '10': 0, '11': 0, '12': 0 };
  var schoolsSet = {};
  var totalStudents = 0;

  for (var j = 1; j < memValues.length; j++) {
    var mRow = memValues[j];
    var rId = String(mRow[0] || '');
    if (!rId) continue;

    var studentClass = String(mRow[2] || '').trim();
    var schoolName = String(mRow[3] || '').trim();
    if (classCounts[studentClass] !== undefined) {
      classCounts[studentClass]++;
    }
    if (schoolName) {
      schoolsSet[schoolName.toLowerCase()] = true;
    }
    totalStudents++;

    if (!membersByReg[rId]) membersByReg[rId] = [];
    membersByReg[rId].push({
      registrationId: rId,
      studentName: String(mRow[1] || ''),
      studentClass: studentClass,
      schoolName: schoolName,
      phone: String(mRow[4] || ''),
      email: String(mRow[5] || ''),
    });
  }

  var statusCounts = { Pending: 0, Approved: 0, Rejected: 0 };
  var categoryCounts = {};
  var registrations = [];

  for (var i = 1; i < regValues.length; i++) {
    var r = regValues[i];
    var id = String(r[0] || '');
    if (!id) continue;

    var cat = String(r[4] || 'Uncategorized');
    var status = String(r[12] || 'Pending');
    var school = String(r[8] || '').trim();
    if (school) {
      schoolsSet[school.toLowerCase()] = true;
    }
    if (statusCounts[status] !== undefined) {
      statusCounts[status]++;
    } else {
      statusCounts.Pending++;
    }
    categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;

    registrations.push({
      registrationId: id,
      submissionDate: String(r[1] || ''),
      teamName: String(r[2] || ''),
      projectTitle: String(r[3] || ''),
      category: cat,
      projectDescription: String(r[5] || ''),
      teamLeader: String(r[6] || ''),
      memberCount: Number(r[7] || 0),
      schoolName: school,
      district: String(r[9] || ''),
      teacherName: String(r[10] || ''),
      teacherPhone: String(r[11] || ''),
      status: status,
      projectRequirements: String(r[13] || ''),
      members: membersByReg[id] || [],
    });
  }

  registrations.reverse();

  return jsonOk_({
    stats: {
      totalTeams: registrations.length,
      totalStudents: totalStudents,
      totalSchools: Object.keys(schoolsSet).length,
      statusCounts: statusCounts,
      classCounts: classCounts,
      categoryCounts: categoryCounts,
    },
    registrations: registrations,
    categories: getStoredCategories_(),
    settings: getStoredEventSettings_(),
  });
}

function handleAdminUpdateStatus_(registrationId, status) {
  var allowed = ['Pending', 'Approved', 'Rejected'];
  if (!registrationId || allowed.indexOf(status) === -1) {
    return jsonError_('Invalid registrationId or status.', 'VALIDATION_ERROR');
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var regSheet = getRequiredSheet_(ss, SHEET_NAMES.REGISTRATIONS);
  var rows = regSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === String(registrationId)) {
      regSheet.getRange(i + 1, 13).setValue(status);
      return jsonOk_({ registrationId: registrationId, status: status });
    }
  }
  return jsonError_('Registration ID not found.', 'NOT_FOUND');
}

function handleAdminSaveCategories_(categories) {
  if (!Array.isArray(categories) || categories.length === 0) {
    return jsonError_('At least one event category is required.', 'VALIDATION_ERROR');
  }
  var sanitized = categories.map(function (c, idx) {
    return {
      id: String(c.id || 'cat-' + (idx + 1)).trim(),
      name: String(c.name || '').trim(),
      description: String(c.description || '').trim(),
      guidelines: Array.isArray(c.guidelines) ? c.guidelines.map(String) : [],
      evaluationCriteria: Array.isArray(c.evaluationCriteria)
        ? c.evaluationCriteria.map(String)
        : [],
      iconName: String(c.iconName || 'Sparkles'),
      isProposed: Boolean(c.isProposed !== false),
    };
  });
  for (var i = 0; i < sanitized.length; i++) {
    if (!sanitized[i].name) {
      return jsonError_('Every category must have a name.', 'VALIDATION_ERROR');
    }
  }
  PropertiesService.getScriptProperties().setProperty(
    PROP_KEYS.CATEGORIES_JSON,
    JSON.stringify(sanitized),
  );
  return jsonOk_({ categories: sanitized });
}

function handleAdminSaveSettings_(settings) {
  if (!settings || !settings.eventName || !settings.eventDate || !settings.collegeName) {
    return jsonError_('Event Name, Event Date, and College Name are required.', 'VALIDATION_ERROR');
  }
  var merged = {
    eventName: String(settings.eventName || DEFAULT_SETTINGS.eventName).trim(),
    tagline: String(settings.tagline || DEFAULT_SETTINGS.tagline).trim(),
    eventDate: DEFAULT_SETTINGS.eventDate,
    eventIsoDate: DEFAULT_SETTINGS.eventIsoDate,
    collegeName: String(settings.collegeName || DEFAULT_SETTINGS.collegeName).trim(),
    venue: String(settings.venue || DEFAULT_SETTINGS.venue).trim(),
    address: String(settings.address || DEFAULT_SETTINGS.address).trim(),
    registrationDeadline: DEFAULT_SETTINGS.registrationDeadline,
    contactNumber: String(settings.contactNumber || DEFAULT_SETTINGS.contactNumber).trim(),
    whatsappNumber: String(settings.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber).replace(
      /\D/g,
      '',
    ),
    email: String(settings.email || DEFAULT_SETTINGS.email).trim(),
    websiteUrl: String(settings.websiteUrl || DEFAULT_SETTINGS.websiteUrl).trim(),
    prizeDetails: String(settings.prizeDetails || DEFAULT_SETTINGS.prizeDetails).trim(),
    certificateNote: String(settings.certificateNote || DEFAULT_SETTINGS.certificateNote).trim(),
  };

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = getRequiredSheet_(ss, SHEET_NAMES.EVENT_SETTINGS);
  if (sheet.getLastRow() < 2) {
    sheet.appendRow([
      merged.eventName,
      merged.eventDate,
      merged.collegeName,
      merged.venue,
      merged.registrationDeadline,
      merged.contactNumber,
      merged.prizeDetails,
    ]);
  } else {
    sheet
      .getRange(2, 1, 1, 7)
      .setValues([
        [
          merged.eventName,
          merged.eventDate,
          merged.collegeName,
          merged.venue,
          merged.registrationDeadline,
          merged.contactNumber,
          merged.prizeDetails,
        ],
      ]);
  }

  PropertiesService.getScriptProperties().setProperty(
    PROP_KEYS.EXTENDED_SETTINGS_JSON,
    JSON.stringify(merged),
  );

  return jsonOk_({ settings: merged });
}

/* -------------------- Helpers -------------------- */

function ensureSheetWithHeaders_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }

  function ensureRegistrationRequirementsHeader_(sheet) {
    var headerRange = sheet.getRange(1, REGISTRATIONS_HEADERS.length);
    if (!String(headerRange.getValue() || '').trim()) {
      headerRange.setValue('Project Requirements');
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function getRequiredSheet_(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    throw new Error('Required sheet "' + name + '" was not found in the bound spreadsheet.');
  }
  return sheet;
}

function verifyDatabaseBinding() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) {
    throw new Error('This Apps Script is not bound to a Google Spreadsheet.');
  }

  var report = {
    spreadsheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    sheetNames: ss.getSheets().map(function (sheet) {
      return sheet.getName();
    }),
  };
  Logger.log(JSON.stringify(report));
  return report;
}

function getStoredCategories_() {
  var raw = PropertiesService.getScriptProperties().getProperty(PROP_KEYS.CATEGORIES_JSON);
  if (!raw) return DEFAULT_CATEGORIES;
  try {
    var parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CATEGORIES;
  } catch (err) {
    return DEFAULT_CATEGORIES;
  }
}

function getStoredEventSettings_() {
  var merged = Object.assign({}, DEFAULT_SETTINGS);
  var extRaw = PropertiesService.getScriptProperties().getProperty(
    PROP_KEYS.EXTENDED_SETTINGS_JSON,
  );
  if (extRaw) {
    try {
      Object.assign(merged, JSON.parse(extRaw));
    } catch (err) {}
  }

  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAMES.EVENT_SETTINGS);
  if (sheet && sheet.getLastRow() >= 2) {
    var row = sheet.getRange(2, 1, 1, 7).getValues()[0];
    if (row[0]) merged.eventName = String(row[0]);
    if (row[1]) merged.eventDate = String(row[1]);
    if (row[2]) merged.collegeName = String(row[2]);
    if (row[3]) merged.venue = String(row[3]);
    if (row[4]) merged.registrationDeadline = String(row[4]);
    if (row[5]) merged.contactNumber = String(row[5]);
    if (row[6]) merged.prizeDetails = String(row[6]);
  }
  merged.eventDate = DEFAULT_SETTINGS.eventDate;
  merged.eventIsoDate = DEFAULT_SETTINGS.eventIsoDate;
  merged.registrationDeadline = DEFAULT_SETTINGS.registrationDeadline;
  return merged;
}

function generateNextRegistrationToken_(existingRows) {
  var existing = {};
  var highestSequence = 0;
  var tokenPrefix = 'AIT-EXPO27-T';

  for (var i = 1; i < existingRows.length; i++) {
    var existingId = String(existingRows[i][0] || '').trim();
    if (!existingId) continue;

    existing[existingId] = true;
    var match = /^AIT-EXPO27-T(\d+)$/.exec(existingId);
    if (match) {
      highestSequence = Math.max(highestSequence, Number(match[1]));
    }
  }

  var sequence = highestSequence + 1;
  while (true) {
    var tokenNumber = String(sequence);
    while (tokenNumber.length < 3) {
      tokenNumber = '0' + tokenNumber;
    }

    var registrationId = tokenPrefix + tokenNumber;
    if (!existing[registrationId]) {
      return {
        registrationId: registrationId,
        tokenNumber: tokenNumber,
      };
    }
    sequence++;
  }
}

function normalizePhone_(raw) {
  var digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) return digits.slice(2);
  if (digits.length === 11 && digits.indexOf('0') === 0) return digits.slice(1);
  return digits;
}

function computeSha256Hex_(input) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input);
  return bytes
    .map(function (b) {
      var v = (b < 0 ? b + 256 : b).toString(16);
      return v.length === 1 ? '0' + v : v;
    })
    .join('');
}

function signTokenPayload_(payloadB64) {
  var secret = PropertiesService.getScriptProperties().getProperty(PROP_KEYS.TOKEN_SECRET);
  if (!secret) {
    secret = Utilities.getUuid();
    PropertiesService.getScriptProperties().setProperty(PROP_KEYS.TOKEN_SECRET, secret);
  }
  var sigBytes = Utilities.computeHmacSha256Signature(payloadB64, secret);
  return Utilities.base64EncodeWebSafe(sigBytes);
}

function constantTimeEquals_(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) {
    return false;
  }
  var diff = 0;
  for (var i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function jsonOk_(data) {
  return ContentService.createTextOutput(JSON.stringify({ ok: true, data: data })).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function jsonError_(message, code) {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: false, message: message }),
  ).setMimeType(ContentService.MimeType.JSON);
}
