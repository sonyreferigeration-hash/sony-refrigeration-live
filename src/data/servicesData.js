import heroAcPhoto from '../assets/images/hero-ac.jpg';
import fridgePhoto from '../assets/images/fridge-luxury.jpg';
import washingPhoto from '../assets/images/washing-machine-luxury.jpg';
import microwavePhoto from '../assets/images/microwave-luxury.jpg';
import freezerPhoto from '../assets/images/deep-freezer-luxury.jpg';
import sparesLuxurySvg from '../assets/images/spare-parts-luxury.svg';

/**
 * Complete catalog of all 6 core repair & spare parts offerings,
 * preserving every piece of original copy, technical specifications, and SVG artwork
 * alongside the new Luxury Black & Gold studio imagery.
 */
export const SERVICES_DATA = [
  {
    id: 'ac',
    route: '/ac-repair-service',
    badgeEn: 'Split & Window',
    badgeHi: 'स्प्लिट एवं विंडो',
    titleEn: 'AC Repair & Service in Padrauna',
    titleHi: 'पडरौना में एसी रिपेयर एवं सर्विस',
    shortDescEn:
      'Complete split, inverter, and window AC repair in Padrauna. Gas charging (R32, R410a, R22), compressor diagnosis, copper coil leak repair, and jet pump cleaning.',
    shortDescHi:
      'स्प्लिट, इन्वर्टर और विंडो एसी की संपूर्ण रिपेयर। गैस चार्जिंग (R32, R410a, R22), कंप्रेसर जांच, कॉपर कॉइल लीक रिपेयर और जेट पंप क्लीनिंग।',
    featuresEn: [
      'Jet pump deep servicing',
      'Nitrogen pressure leak testing',
      'Inverter AC PCB circuit repair',
    ],
    featuresHi: [
      'जेट पंप डीप सर्विसिंग',
      'नाइट्रोजन प्रेशर लीक टेस्टिंग',
      'इन्वर्टर एसी पीसीबी सर्किट रिपेयर',
    ],
    image: heroAcPhoto,
    legacySvg: '/images/ac-service.svg',
    waMessage: 'Hello Sony Refrigeration, I need AC Repair & Service in Padrauna',
    seo: {
      title: 'AC Repair in Padrauna | AC Service in Padrauna | Sony Refrigeration & Spares',
      description:
        'Looking for trusted AC repair in Padrauna or AC service in Padrauna? Sony Refrigeration (Since 1999) provides split, window & inverter AC gas charging, jet cleaning, and PCB repair. Call +91 7753054090.',
      keywords:
        'AC Repair in Padrauna, AC Service in Padrauna, Inverter AC Repair Padrauna, Split AC Installation Kushinagar, AC Gas Charging Padrauna, AC PCB Repair',
    },
    page: {
      bannerTitleEn: 'AC Repair & Service in Padrauna',
      bannerTitleHi: 'पडरौना में एसी रिपेयर एवं सर्विस',
      bannerDescEn:
        'Doorstep cooling diagnostics, precision gas charging, jet pump chemical servicing, and inverter PCB repairs across Padrauna & Kushinagar.',
      bannerDescHi:
        'पडरौना और कुशीनगर में होम विजिट कूलिंग जांच, सटीक गैस चार्जिंग, जेट पंप सर्विसिंग और इन्वर्टर पीसीबी रिपेयर।',
      introHeadingEn: 'Fast & Reliable AC Service in Padrauna, Kushinagar',
      introHeadingHi: 'पडरौना, कुशीनगर में तेज एवं विश्वसनीय एसी सर्विस',
      introParagraphsEn: [
        'Summers in Eastern Uttar Pradesh bring intense heat and humidity. A malfunctioning air conditioner disrupts home comfort and workspace productivity. Sony Refrigeration & Spares (Cooling Solutions Since 1999) is Padrauna’s specialized cooling provider, delivering prompt doorstep repair and maintenance for all split, window, and modern inverter air conditioner brands.',
      ],
      introParagraphsHi: [
        'पूर्वी उत्तर प्रदेश की भीषण गर्मी और उमस में खराब एसी घर और दुकान के आराम को बाधित करता है। सोनी रेफ्रिजरेशन एंड स्पेयर्स (1999 से कूलिंग समाधान) पडरौना में स्प्लिट, विंडो और इन्वर्टर एसी की त्वरित होम सर्विस प्रदान करता है।',
      ],
      issuesTitleEn: 'Common Air Conditioner Issues We Fix',
      issuesTitleHi: 'सामान्य एसी समस्याएं जिनका हम समाधान करते हैं',
      issues: [
        {
          titleEn: 'AC Not Cooling / Weak Airflow',
          titleHi: 'एसी ठंडा न करना / कम हवा आना',
          descEn: 'Caused by choked cooling coils, low refrigerant levels, or failing compressor capacitors.',
          descHi: 'चोक कूलिंग कॉइल, कम गैस या खराब कंप्रेसर कैपेसिटर के कारण कूलिंग में कमी।',
        },
        {
          titleEn: 'Water Dripping Inside Room',
          titleHi: 'कमरे के अंदर पानी टपकना',
          descEn: 'Blocked drain tray, fungus in the drain pipe, or improperly leveled indoor unit.',
          descHi: 'ड्रेन ट्रे या पाइप में रुकावट, फंगस जमाव या इनडोर यूनिट के असंतुलन से पानी गिरना।',
        },
        {
          titleEn: 'Inverter AC PCB Error Codes',
          titleHi: 'इन्वर्टर एसी पीसीबी एरर कोड',
          descEn: 'Communication failure between indoor and outdoor PCB, voltage surges, or sensor defects.',
          descHi: 'इनडोर और आउटडोर पीसीबी संचार त्रुटि, वोल्टेज सर्ज या सेंसर खराबी।',
        },
        {
          titleEn: 'Excessive Noise & Vibration',
          titleHi: 'अत्यधिक शोर और कंपन',
          descEn: 'Outdoor condenser fan motor misalignment, loose bracket fittings, or compressor bearing wear.',
          descHi: 'आउटडोर फैन मोटर मिसअलाइनमेंट, ढीले ब्रैकेट या कंप्रेसर बेयरिंग में घिसाव।',
        },
      ],
      solutionsTitleEn: 'Our Specialized AC Repair & Maintenance Solutions',
      solutionsTitleHi: 'हमारी विशेष एसी रिपेयर एवं मेंटेनेंस सेवाएं',
      solutions: [
        {
          strongEn: 'High-Pressure Jet Pump Foam Servicing:',
          strongHi: 'हाई-प्रेशर जेट पंप फोम सर्विसिंग:',
          textEn: 'Deep cleaning of indoor cooling fins and outdoor condenser coils removing caked dust and restoring heat exchange efficiency.',
          textHi: 'इनडोर कूलिंग फिन्स और आउटडोर कंडेनसर कॉइल की गहरी सफाई जिससे ठंडक और बिजली बचत दोनों बढ़ें।',
        },
        {
          strongEn: 'Nitrogen Leak Testing & Silver Copper Brazing:',
          strongHi: 'नाइट्रोजन लीक टेस्टिंग और सिल्वर कॉपर ब्रेजिंग:',
          textEn: 'We detect invisible pinhole leaks in copper piping using high-pressure nitrogen testing before brazing with silver rods.',
          textHi: 'कॉपर पाइपिंग में सूक्ष्म लीकेज की पहचान कर सिल्वर रॉड से मजबूत वेल्डिंग/ब्रेजिंग।',
        },
        {
          strongEn: '100% Pure Refrigerant Gas Charging:',
          strongHi: '100% शुद्ध रेफ्रिजरेंट गैस चार्जिंग:',
          textEn: 'Accurate weighing and charging of authentic R-32, R-410A, and R-22 refrigerants according to factory PSI ratings.',
          textHi: 'फैक्ट्री मानकों के अनुसार असली R-32, R-410A और R-22 गैस की सटीक चार्जिंग।',
        },
        {
          strongEn: 'Compressor & Run Capacitor Replacement:',
          strongHi: 'कंप्रेसर एवं रन कैपेसिटर बदलाव:',
          textEn: 'Direct replacement using original manufacturer-specified compressors and heavy-duty capacitors.',
          textHi: 'ओरिजिनल कंप्रेसर और हैवी-ड्यूटी कैपेसिटर द्वारा भरोसेमंद बदलाव।',
        },
        {
          strongEn: 'Inverter AC PCB Repair:',
          strongHi: 'इन्वर्टर एसी पीसीबी रिपेयर:',
          textEn: 'Board-level diagnostics for power section transistors, bridge rectifiers, and microcontrollers.',
          textHi: 'पावर ट्रांजिस्टर, रेक्टिफायर और माइक्रोकंट्रोलर की बोर्ड-लेवल जांच व मरम्मत।',
        },
      ],
      brandsText:
        'Voltas, Daikin, LG, Samsung, Lloyd, Hitachi, Blue Star, Panasonic, Godrej, Carrier, and Whirlpool.',
      ctaBoxTitleEn: 'Need Emergency AC Repair in Padrauna Today?',
      ctaBoxTitleHi: 'क्या आज पडरौना में तुरंत एसी रिपेयर की आवश्यकता है?',
      ctaBoxDescEn:
        'Our technician is just a phone call away. We provide priority home visits across Padrauna, Kasia Road, Station Road, and surrounding towns.',
      ctaBoxDescHi:
        'हमारा तकनीशियन बस एक कॉल की दूरी पर है। पडरौना, कसया रोड, स्टेशन रोड और आसपास प्राथमिकता विजिट।',
      sidebarCardTitleEn: 'Genuine Parts Guarantee',
      sidebarCardDescEn:
        'We operate our own spare parts counter in Padrauna. Every capacitor, motor, sensor, and copper fitting installed is 100% brand-authentic.',
    },
  },
  {
    id: 'fridge',
    route: '/refrigerator-repair',
    badgeEn: 'Single & Double Door',
    badgeHi: 'सिंगल एवं डबल डोर',
    titleEn: 'Refrigerator Repair in Padrauna',
    titleHi: 'पडरौना में फ्रिज रिपेयरिंग',
    shortDescEn:
      'Reliable fridge repair across Padrauna. Expert diagnosis for not cooling, excessive ice build-up, compressor not turning on, thermostat failures, and gas refill.',
    shortDescHi:
      'पडरौना में भरोसेमंद फ्रिज रिपेयर। कूलिंग न होना, अधिक बर्फ जमना, कंप्रेसर न चलना, थर्मोस्टेट खराबी और गैस रिफिलिंग।',
    featuresEn: [
      'OEM compressor replacement',
      'Defrost heater & sensor repair',
      'Door gasket & seal replacement',
    ],
    featuresHi: [
      'ओरिजिनल कंप्रेसर बदलाव',
      'डीफ्रॉस्ट हीटर एवं सेंसर रिपेयर',
      'डोर गैसकेट और सील फिटिंग',
    ],
    image: fridgePhoto,
    legacySvg: '/images/fridge-service.svg',
    waMessage: 'Hello Sony Refrigeration, I need Refrigerator Repair in Padrauna',
    seo: {
      title: 'Refrigerator Repair in Padrauna | Fridge Service | Sony Refrigeration & Spares',
      description:
        'Need expert refrigerator repair in Padrauna? Sony Refrigeration (Est. 1999) offers same-day fridge repair, R134a/R600a gas charging, compressor replacement & thermostat repair in Kushinagar. Call +91 7753054090.',
      keywords:
        'Refrigerator Repair in Padrauna, Fridge Repair in Kushinagar, Double Door Refrigerator Repair, Inverter Fridge Repair Padrauna, Refrigerator Gas Charging, Fridge Compressor Replacement',
    },
    page: {
      bannerTitleEn: 'Refrigerator Repair in Padrauna',
      bannerTitleHi: 'पडरौना में रेफ्रिजरेटर रिपेयर',
      bannerDescEn:
        'Doorstep repair for single-door, double-door, multi-door, and frost-free inverter refrigerators with authentic spare parts in Kushinagar.',
      bannerDescHi:
        'सिंगल-डोर, डबल-डोर और फ्रॉस्ट-फ्री इन्वर्टर फ्रिज की असली स्पेयर पार्ट्स के साथ घर पर रिपेयरिंग।',
      introHeadingEn: 'Expert Refrigerator Repair & Gas Refilling in Padrauna',
      introHeadingHi: 'पडरौना में विशेषज्ञ फ्रिज रिपेयर एवं गैस रिफिलिंग',
      introParagraphsEn: [
        'A refrigerator running non-stop without cooling, leaking water on your kitchen floor, or tripping your power breaker causes instant stress and food spoilage. Sony Refrigeration & Spares brings experienced technicians directly to your home in Padrauna, Kasia, Tamkuhi, and surrounding Kushinagar areas to diagnose and resolve cooling problems on the spot.',
      ],
      introParagraphsHi: [
        'बिना ठंडक के लगातार चलता फ्रिज, रसोई में पानी गिरना या बार-बार ट्रिप होना खाद्य सामग्री खराब कर सकता है। सोनी रेफ्रिजरेशन एंड स्पेयर्स के अनुभवी तकनीशियन पडरौना, कसया, तमकुही व कुशीनगर में आपके घर आकर तुरंत समाधान करते हैं।',
      ],
      issuesTitleEn: 'Frequent Refrigerator Breakdowns We Solve',
      issuesTitleHi: 'प्रमुख फ्रिज समस्याएं जिनका हम निवारण करते हैं',
      issues: [
        {
          titleEn: 'Fridge Not Cooling (Freezer Working)',
          titleHi: 'नीचे फ्रिज ठंडा न होना (फ्रीजर चल रहा हो)',
          descEn: 'Caused by a failed defrost timer, bimetal sensor, or blocked air damper duct between compartments.',
          descHi: 'खराब डीफ्रॉस्ट टाइमर, बाइमेटल सेंसर या एयर डक्ट में बर्फ जमने के कारण।',
        },
        {
          titleEn: 'Compressor Humming but Not Starting',
          titleHi: 'कंप्रेसर से आवाज आना लेकिन चालू न होना',
          descEn: 'Defective PTC start relay, overloaded start capacitor, or faulty inverter compressor driver PCB.',
          descHi: 'खराब PTC रिले, ओवरलोड प्रोटेक्टर, कैपेसिटर या इन्वर्टर ड्राइवर पीसीबी की खराबी।',
        },
        {
          titleEn: 'Water Pool Inside Vegetable Crisper',
          titleHi: 'वेजिटेबल बॉक्स के पास पानी भरना',
          descEn: 'Choked defrost drain hole allowing condensation melt-water to overflow into food chambers.',
          descHi: 'डीफ्रॉस्ट ड्रेन पाइप जाम होने से पानी बाहर की बजाय फ्रिज के अंदर जमा होना।',
        },
        {
          titleEn: 'Excessive Ice Accumulation on Coils',
          titleHi: 'कॉइल पर अत्यधिक बर्फ जमना',
          descEn: 'Failed defrost heating element or damaged thermal cut-out fuse preventing cycle defrosting.',
          descHi: 'डीफ्रॉस्ट हीटर या थर्मल फ्यूज खराब होने से ऑटो-डीफ्रॉस्ट प्रक्रिया रुक जाना।',
        },
      ],
      solutionsTitleEn: 'Our Refrigerator Repair Capabilities',
      solutionsTitleHi: 'हमारी रेफ्रिजरेटर रिपेयर क्षमताएं',
      solutions: [
        {
          strongEn: 'OEM Compressor Replacement:',
          strongHi: 'ओरिजिनल OEM कंप्रेसर बदलाव:',
          textEn: 'We install factory-compatible rotary and reciprocating compressors (LG, Samsung, Godrej, Whirlpool) with high-efficiency oil lubrication.',
          textHi: 'एलजी, सैमसंग, गोदरेज और व्हर्लपूल के अनुकूल असली कंप्रेसर की फिटिंग।',
        },
        {
          strongEn: 'R-134a / R-600a Gas Charging:',
          strongHi: 'R-134a / R-600a गैस चार्जिंग:',
          textEn: 'Precision evacuation, vacuum holding test, and charging of eco-friendly isobutane (R600a) and R134a refrigerants.',
          textHi: 'वैक्यूम टेस्टिंग के बाद सटीक मात्रा में शुद्ध R600a एवं R134a गैस चार्जिंग।',
        },
        {
          strongEn: 'Defrost Cycle Diagnostics:',
          strongHi: 'डीफ्रॉस्ट साइकिल डायग्नोस्टिक्स:',
          textEn: 'Replacement of damaged defrost heaters, bimetal thermostats, defrost timers, and temperature sensors.',
          textHi: 'खराब हीटर, बाइमेटल थर्मोस्टेट, टाइमर और टेम्परेचर सेंसर का बदलाव।',
        },
        {
          strongEn: 'Door Gasket & Magnetic Seal Fitting:',
          strongHi: 'डोर गैसकेट एवं मैग्नेटिक सील फिटिंग:',
          textEn: 'Replacement of hardened or ripped door gaskets that cause cold air leakage and high power bills.',
          textHi: 'कड़ी या फटी रबर सील बदलकर कूलिंग लीकेज और बिजली खर्च को रोकना।',
        },
        {
          strongEn: 'Inverter Board Troubleshooting:',
          strongHi: 'इन्वर्टर बोर्ड जांच व मरम्मत:',
          textEn: 'Circuit testing for smart inverter BLDC motor drivers and sensor input stages.',
          textHi: 'स्मार्ट इन्वर्टर BLDC मोटर ड्राइवर और सेंसर सर्किट की सटीक जांच।',
        },
      ],
      brandsText:
        'LG (Smart Inverter), Samsung (Digital Inverter), Whirlpool (IntelliFresh), Godrej (Edge Pro), Haier, Panasonic, Bosch, and Kelvinator.',
      ctaBoxTitleEn: 'Protect Your Food & Medicine Today',
      ctaBoxTitleHi: 'आज ही अपने फ्रिज की कूलिंग बहाल करवाएं',
      ctaBoxDescEn:
        'Our doorstep technician can visit your home today in Padrauna to inspect your refrigerator.',
      ctaBoxDescHi:
        'हमारा होम सर्विस तकनीशियन आज ही पडरौना में आपके फ्रिज की जांच के लिए आ सकता है।',
      sidebarCardTitleEn: 'Original Fridge Spares',
      sidebarCardDescEn:
        'From PTC relays and start capacitors to copper dryer filters and defrost timers, our in-house store guarantees genuine parts.',
    },
  },
  {
    id: 'washing',
    route: '/washing-machine-repair',
    badgeEn: 'Front & Top Load',
    badgeHi: 'फ्रंट एवं टॉप लोड',
    titleEn: 'Washing Machine Repair in Kushinagar',
    titleHi: 'कुशीनगर में वाशिंग मशीन रिपेयर',
    shortDescEn:
      'Top-load, front-load, and semi-automatic washing machine repairs. Solving spinning issues, drainage errors, drum vibration, noisy motor bearings, and PCB faults.',
    shortDescHi:
      'टॉप-लोड, फ्रंट-लोड और सेमी-ऑटोमैटिक वाशिंग मशीन की रिपेयर। स्पिन न होना, पानी न निकलना, ड्रम कंपन, मोटर बेयरिंग और पीसीबी खराबी।',
    featuresEn: [
      'Motor & belt replacement',
      'Drain pump & inlet valve repair',
      'Drum bearing & spider assembly',
    ],
    featuresHi: [
      'मोटर और बेल्ट बदलाव',
      'ड्रेन पंप व इनलेट वाल्व रिपेयर',
      'ड्रम बेयरिंग और स्पाइडर असेंबली',
    ],
    image: washingPhoto,
    legacySvg: '/images/washing-machine.svg',
    waMessage: 'Hello Sony Refrigeration, I need Washing Machine Repair in Kushinagar',
    seo: {
      title: 'Washing Machine Repair in Kushinagar | Sony Refrigeration & Spares',
      description:
        'Expert washing machine repair in Kushinagar & Padrauna (Est. 1999). Doorstep fixes for front load, top load & semi-automatic washers. Drum bearings, motor, PCB & drain issues. Call +91 7753054090.',
      keywords:
        'Washing Machine Repair in Kushinagar, Washing Machine Repair Padrauna, Front Load Washing Machine Repair, Automatic Washer Service Kushinagar, Washing Machine PCB Repair',
    },
    page: {
      bannerTitleEn: 'Washing Machine Repair in Kushinagar',
      bannerTitleHi: 'कुशीनगर में वाशिंग मशीन रिपेयर',
      bannerDescEn:
        'Doorstep repair for Front Load, Top Load, and Semi-Automatic Washing Machines in Kushinagar district & Padrauna.',
      bannerDescHi:
        'पडरौना व कुशीनगर जिले में फ्रंट लोड, टॉप लोड और सेमी-ऑटोमैटिक वाशिंग मशीन की घर पर मरम्मत।',
      introHeadingEn: 'Fast Doorstep Washing Machine Repair Across Kushinagar',
      introHeadingHi: 'पूरे कुशीनगर में त्वरित वाशिंग मशीन होम सर्विस',
      introParagraphsEn: [
        'Modern fully automatic washing machines rely on sophisticated balance sensors, inverter drive motors, drainage pumps, and electronic control boards (PCB). When a machine stops mid-cycle, shakes violently during spin, or refuses to drain, you need skilled appliance specialists who understand both mechanical gearing and electronic control circuits.',
        'Sony Refrigeration & Spares provides comprehensive on-site washing machine servicing in Padrauna, Kasia, Tamkuhi Raj, Hata, and neighboring areas of Kushinagar.',
      ],
      introParagraphsHi: [
        'आधुनिक फुली ऑटोमैटिक वाशिंग मशीनें बैलेंस सेंसर, इन्वर्टर मोटर, ड्रेन पंप और इलेक्ट्रॉनिक पीसीबी पर काम करती हैं। जब मशीन बीच में रुक जाए या तेज आवाज करे, तो अनुभवी विशेषज्ञ की आवश्यकता होती है।',
        'सोनी रेफ्रिजरेशन एंड स्पेयर्स पडरौना, कसया, तमकुही राज, हाटा और कुशीनगर में घर पर ही संपूर्ण रिपेयर सेवा देता है।',
      ],
      issuesTitleEn: 'Common Washing Machine Problems We Remedy',
      issuesTitleHi: 'सामान्य वाशिंग मशीन समस्याएं जिन्हें हम ठीक करते हैं',
      issues: [
        {
          titleEn: 'Drum Not Spinning / Rotating',
          titleHi: 'ड्रम का न घूमना / स्पिन न होना',
          descEn: 'Worn drive belt, broken motor carbon brushes, damaged drum pulley, or motor driver triac fault on the PCB.',
          descHi: 'घिसी हुई ड्राइव बेल्ट, मोटर कार्बन ब्रश, पुली या पीसीबी मोटर ड्राइवर में खराबी।',
        },
        {
          titleEn: 'Water Not Draining / OE Error',
          titleHi: 'पानी बाहर न निकलना / OE एरर',
          descEn: 'Clogged coin trap filter, damaged drain pump motor, or stuck check-valve impeding water ejection.',
          descHi: 'कॉइन फिल्टर चोक होना, खराब ड्रेन पंप मोटर या अटका हुआ चेक-वाल्व।',
        },
        {
          titleEn: 'Extreme Vibration & Banging Sound',
          titleHi: 'तेज कंपन व खटखटाहट की आवाज',
          descEn: 'Rusted stainless steel drum bearings, cracked spider bracket arms, or worn suspension damper shock absorbers.',
          descHi: 'जंग लगे ड्रम बेयरिंग, टूटा स्पाइडर ब्रैकेट या खराब शॉक एब्जॉर्बर।',
        },
        {
          titleEn: 'Door Lock Error (dE / dL)',
          titleHi: 'डोर लॉक एरर (dE / dL)',
          descEn: 'Faulty bi-metal door interlock switch, broken latch handle, or loose wiring harness.',
          descHi: 'खराब डोर इंटरलॉक स्विच, टूटा हैंडल या ढीला वायरिंग कनेक्शन।',
        },
      ],
      solutionsTitleEn: 'Our Service Specialties',
      solutionsTitleHi: 'हमारी वाशिंग मशीन रिपेयर विशेषताएं',
      solutions: [
        {
          strongEn: 'Front-Load Drum Bearing & Spider Replacement:',
          strongHi: 'फ्रंट-लोड ड्रम बेयरिंग व स्पाइडर बदलाव:',
          textEn: 'We rebuild squealing front-load drums using genuine water seals, high-grade SKF/NSK bearings, and original spider brackets.',
          textHi: 'ओरिजिनल वॉटर सील, SKF/NSK बेयरिंग और असली स्पाइडर ब्रैकेट के साथ ड्रम रिपेयर।',
        },
        {
          strongEn: 'Top-Load Gearbox Restoration:',
          strongHi: 'टॉप-लोड गियरबॉक्स रिस्टोरेशन:',
          textEn: 'Repair and replacement of worn agitation gearboxes and clutch mechanisms.',
          textHi: 'घिसे गियरबॉक्स और क्लच असेंबली की सटीक मरम्मत व बदलाव।',
        },
        {
          strongEn: 'Inverter Direct Drive (DD) Motor Testing:',
          strongHi: 'इन्वर्टर डायरेक्ट ड्राइव (DD) मोटर जांच:',
          textEn: 'Hall sensor inspection and stator/rotor diagnostics for LG Direct Drive and Samsung Digital Inverter machines.',
          textHi: 'एलजी डायरेक्ट ड्राइव और सैमसंग डिजिटल इन्वर्टर मशीनों के हॉल सेंसर व स्टेटर जांच।',
        },
        {
          strongEn: 'Water Inlet & Drain Valve Servicing:',
          strongHi: 'वॉटर इनलेट व ड्रेन वाल्व सर्विसिंग:',
          textEn: 'Solving slow water filling, continuous water intake (IE error), and drain pump failures.',
          textHi: 'धीमी पानी भराई, लगातार पानी आना (IE एरर) और ड्रेन पंप खराबी का समाधान।',
        },
        {
          strongEn: 'Electronic PCB Board Repair:',
          strongHi: 'इलेक्ट्रॉनिक पीसीबी बोर्ड रिपेयर:',
          textEn: 'Micro-soldering of burned power relays, pressure sensor circuits, and memory chips.',
          textHi: 'जले हुए पावर रिले, प्रेशर सेंसर सर्किट और मेमोरी आईसी की माइक्रो-सोल्डरिंग।',
        },
      ],
      brandsText:
        'IFB (Senorita, Elena), LG (Direct Drive & Smart Inverter), Samsung (EcoBubble, Wobble), Whirlpool (WhiteMagic, 360 BloomWash), Bosch, Haier, Godrej, and Panasonic.',
      ctaBoxTitleEn: 'Washing Machine Stalled with Wet Clothes?',
      ctaBoxTitleHi: 'क्या आपकी वाशिंग मशीन बीच चक्र में रुक गई है?',
      ctaBoxDescEn:
        'Call our Padrauna dispatch center for immediate same-day technician visit at your home in Kushinagar.',
      ctaBoxDescHi:
        'कुशीनगर में उसी दिन होम विजिट के लिए हमारे पडरौना केंद्र पर तुरंत कॉल करें।',
      sidebarCardTitleEn: 'Washing Machine Spares',
      sidebarCardDescEn:
        'Drain motors, inlet valves, pulsator plates, drive belts, pressure sensors, and capacitors in stock at Padrauna.',
    },
  },
  {
    id: 'microwave',
    route: '/microwave-repair',
    badgeEn: 'Solo, Grill & Convection',
    badgeHi: 'सोलो, ग्रिल व कन्वेक्शन',
    titleEn: 'Microwave Oven Repair',
    titleHi: 'माइक्रोवेव ओवन रिपेयर',
    shortDescEn:
      'Fast microwave servicing in Padrauna. Fixing heating failures, magnetron replacement, turntable motor stoppage, touch keypad unresponsiveness, and high-voltage diode repair.',
    shortDescHi:
      'पडरौना में सुरक्षित माइक्रोवेव सर्विस। खाना गर्म न होना, मैग्नेट्रॉन बदलाव, टर्नटेबल मोटर, टच कीपैड और हाई-वोल्टेज डायोड रिपेयर।',
    featuresEn: [
      'Magnetron & transformer testing',
      'Micro-switch & door lock service',
      'High-voltage capacitor replacement',
    ],
    featuresHi: [
      'मैग्नेट्रॉन और ट्रांसफार्मर टेस्टिंग',
      'माइक्रो-स्विच व डोर लॉक सर्विस',
      'हाई-वोल्टेज कैपेसिटर बदलाव',
    ],
    image: microwavePhoto,
    legacySvg: '/images/microwave.svg',
    waMessage: 'Hello Sony Refrigeration, I need Microwave Repair in Padrauna',
    seo: {
      title: 'Microwave Repair in Padrauna | Oven Service | Sony Refrigeration & Spares',
      description:
        'Fast microwave oven repair in Padrauna & Kushinagar (Est. 1999). Fixing not heating, sparking, touch keypad, turntable & magnetron replacement for solo, grill & convection ovens. Call +91 7753054090.',
      keywords:
        'Microwave Repair in Padrauna, Microwave Oven Service Kushinagar, Convection Microwave Repair, Magnetron Replacement Padrauna, Microwave Heating Problem, Home Appliance Repair in Kushinagar',
    },
    page: {
      bannerTitleEn: 'Microwave Oven Repair in Padrauna',
      bannerTitleHi: 'पडरौना में माइक्रोवेव ओवन रिपेयर',
      bannerDescEn:
        'Safe, specialized repair for Solo, Grill, and Convection Microwave Ovens in Padrauna & Kushinagar.',
      bannerDescHi:
        'पडरौना और कुशीनगर में सोलो, ग्रिल और कन्वेक्शन माइक्रोवेव ओवन की सुरक्षित और विशेषज्ञ रिपेयर।',
      introHeadingEn: 'Professional Microwave Diagnostics & Magnetron Replacement',
      introHeadingHi: 'पेशेवर माइक्रोवेव जांच व मैग्नेट्रॉन रिप्लेसमेंट',
      introParagraphsEn: [
        'Microwave ovens generate high electrical voltages (over 2,000 volts) to power the magnetron tube. Servicing them requires strict safety procedures, specialized discharge tools, and proper testing. At Sony Refrigeration & Spares, our trained appliance engineers handle all types of microwave defects safely at our Padrauna workshop or via doorstep inspection.',
      ],
      introParagraphsHi: [
        'माइक्रोवेव ओवन मैग्नेट्रॉन ट्यूब चलाने के लिए 2,000 वोल्ट से अधिक हाई-वोल्टेज उत्पन्न करते हैं, इसलिए इनकी रिपेयर में सख्त सुरक्षा और विशेष उपकरणों की आवश्यकता होती है। सोनी रेफ्रिजरेशन एंड स्पेयर्स के प्रशिक्षित इंजीनियर सुरक्षित जांच व मरम्मत करते हैं।',
      ],
      issuesTitleEn: 'Common Microwave Failures We Repair',
      issuesTitleHi: 'सामान्य माइक्रोवेव खराबियां जिन्हें हम ठीक करते हैं',
      issues: [
        {
          titleEn: "Turns On But Doesn't Heat Food",
          titleHi: 'चालू होने पर भी खाना गर्म न होना',
          descEn: 'Burned high-voltage diode, shorted high-voltage capacitor, or defective magnetron vacuum tube.',
          descHi: 'जला हुआ हाई-वोल्टेज डायोड, शॉर्ट कैपेसिटर या खराब मैग्नेट्रॉन ट्यूब।',
        },
        {
          titleEn: 'Sparking / Crackling Arcs Inside',
          titleHi: 'अंदर चिंगारी या स्पार्किंग होना',
          descEn: 'Burnt mica waveguide cover, charred turntable roller ring, or chipped cavity enamel coating.',
          descHi: 'जला हुआ माइका वेवगाइड शीट कवर, खराब रोलर रिंग या कैविटी कोटिंग।',
        },
        {
          titleEn: 'Touch Keypad Not Responding',
          titleHi: 'टच कीपैड काम न करना',
          descEn: 'Moisture damage to the membrane touch switch ribbon or damaged microcontroller input line.',
          descHi: 'मेम्ब्रेन टच स्विच रिबन में नमी या कंट्रोलर इनपुट लाइन की खराबी।',
        },
        {
          titleEn: 'Glass Turntable Not Rotating',
          titleHi: 'कांच की प्लेट (टर्नटेबल) न घूमना',
          descEn: 'Burned synchronous drive motor, stripped coupler gear, or broken drive shaft.',
          descHi: 'जली हुई सिंक्रोनस मोटर, घिसा कपलर गियर या टूटा ड्राइव शाफ्ट।',
        },
      ],
      solutionsTitleEn: 'Our Service Capabilities',
      solutionsTitleHi: 'हमारी माइक्रोवेव रिपेयर सेवाएं',
      solutions: [
        {
          strongEn: 'Original Magnetron Replacement:',
          strongHi: 'ओरिजिनल मैग्नेट्रॉन बदलाव:',
          textEn: 'We stock genuine Galanz, Toshiba, and LG-compatible magnetron tubes for rapid restoration of heating performance.',
          textHi: 'गैलैंज, तोशिबा और एलजी के अनुकूल असली मैग्नेट्रॉन ट्यूब द्वारा त्वरित समाधान।',
        },
        {
          strongEn: 'High-Voltage Safety Overhaul:',
          strongHi: 'हाई-वोल्टेज सेफ्टी ओवरहॉल:',
          textEn: 'Testing and replacement of high-voltage transformers, 0.9µF - 1.05µF capacitors, and 12kV rectifier diodes.',
          textHi: 'हाई-वोल्टेज ट्रांसफार्मर, कैपेसिटर और 12kV रेक्टिफायर डायोड की जांच व बदलाव।',
        },
        {
          strongEn: 'Mica Sheet Waveguide Cover Replacement:',
          strongHi: 'माइका शीट वेवगाइड कवर बदलना:',
          textEn: 'Preventing destructive sparks and protecting the antenna chamber from vapor and grease.',
          textHi: 'स्पार्किंग रोकने और मैग्नेट्रॉन एंटीना को भाप व चिकनाई से बचाने के लिए नई माइका शीट।',
        },
        {
          strongEn: 'Door Interlock Safety Switches:',
          strongHi: 'डोर इंटरलॉक सेफ्टी स्विच:',
          textEn: 'Replacing sticky primary, secondary, and monitor door micro-switches that cause main fuse blowout upon door opening.',
          textHi: 'दरवाजा खोलने पर फ्यूज उड़ने की समस्या को ठीक करने के लिए माइक्रो-स्विच बदलाव।',
        },
        {
          strongEn: 'Display & Power Supply PCB Repair:',
          strongHi: 'डिस्प्ले व पावर सप्लाई पीसीबी रिपेयर:',
          textEn: 'Rectifying dead units, dim display digits, and faulty timer relays.',
          textHi: 'डेड ओवन, धुंधले डिस्प्ले अंक और खराब टाइमर रिले की मरम्मत।',
        },
      ],
      brandsText: 'LG (Charcoal Convection), Samsung (Ceramic Inside), IFB, Whirlpool, Bajaj, Godrej, Morphy Richards, and Panasonic.',
      ctaBoxTitleEn: 'Microwave Stopped Working?',
      ctaBoxTitleHi: 'माइक्रोवेव काम करना बंद कर दिया है?',
      ctaBoxDescEn:
        'Do not attempt risky DIY high-voltage repairs. Call our technicians in Padrauna for prompt, safe troubleshooting.',
      ctaBoxDescHi:
        'हाई-वोल्टेज के कारण स्वयं मरम्मत का जोखिम न लें। सुरक्षित जांच के लिए पडरौना में हमारे तकनीशियन को कॉल करें।',
      sidebarCardTitleEn: 'Genuine Microwave Parts',
      sidebarCardDescEn:
        'Magnetrons, high-voltage diodes, glass plates, rollers, door latches, and fuses available at our Padrauna counter.',
    },
  },
  {
    id: 'freezer',
    route: '/deep-freezer-repair',
    badgeEn: 'Commercial & Dairy',
    badgeHi: 'कमर्शियल व डेयरी',
    titleEn: 'Deep Freezer Repair & Maintenance',
    titleHi: 'डीप फ्रीजर रिपेयर व मेंटेनेंस',
    shortDescEn:
      'Commercial and retail deep freezer repair in Padrauna & Kushinagar. Essential for dairy shops, ice-cream parlors, restaurants, and medical refrigeration storage.',
    shortDescHi:
      'पडरौना व कुशीनगर में कमर्शियल डीप फ्रीजर रिपेयर। डेयरी, आइसक्रीम पार्लर, रेस्टोरेंट और मेडिकल स्टोरेज के लिए आवश्यक त्वरित सेवा।',
    featuresEn: [
      'Heavy-duty compressor restoration',
      'Evaporator coil brazing & leak fix',
      'Digital sub-zero thermostat tuning',
    ],
    featuresHi: [
      'हैवी-ड्यूटी कंप्रेसर फिटिंग',
      'कॉइल ब्रेजिंग व लीक रिपेयर',
      'डिजिटल सब-जीरो थर्मोस्टेट ट्यूनिंग',
    ],
    image: freezerPhoto,
    legacySvg: '/images/deep-freezer.svg',
    waMessage: 'Hello Sony Refrigeration, I need Deep Freezer Repair in Padrauna',
    seo: {
      title: 'Deep Freezer Repair in Padrauna & Kushinagar | Commercial Refrigeration Experts',
      description:
        'Commercial & retail deep freezer repair in Padrauna and Kushinagar (Est. 1999). Specializing in chest freezers, visicoolers, ice-cream storage & dairy chillers. Fast emergency service. Call +91 7753054090.',
      keywords:
        'Deep Freezer Repair in Padrauna, Commercial Refrigeration Kushinagar, Chest Freezer Repair, Visicooler Repair Padrauna, Deep Freezer Gas Charging, Commercial Refrigerator Service Kushinagar',
    },
    page: {
      bannerTitleEn: 'Deep Freezer Repair in Padrauna & Kushinagar',
      bannerTitleHi: 'पडरौना व कुशीनगर में डीप फ्रीजर रिपेयर',
      bannerDescEn:
        'Emergency on-site repair for commercial chest freezers, glass-top visicoolers, and dairy cold storage units.',
      bannerDescHi:
        'कमर्शियल चेस्ट फ्रीजर, ग्लास-टॉप विजिकूलर और डेयरी कोल्ड स्टोरेज यूनिट्स के लिए आपातकालीन ऑन-साइट रिपेयर।',
      introHeadingEn: 'Commercial Refrigeration Support for Businesses in Kushinagar',
      introHeadingHi: 'कुशीनगर के व्यापारियों के लिए कमर्शियल रेफ्रिजरेशन सपोर्ट',
      introParagraphsEn: [
        'For local sweet shops, dairy parlors, supermarkets, ice cream distributors, and medical storage units in Padrauna and Kushinagar, a deep freezer breakdown means potential loss of valuable inventory. Sony Refrigeration & Spares provides rapid-response emergency servicing to prevent stock loss and restore sub-zero cooling immediately.',
      ],
      introParagraphsHi: [
        'पडरौना व कुशीनगर की मिठाई दुकानों, डेयरी, आइसक्रीम डिस्ट्रीब्यूटर्स और मेडिकल स्टोरेज के लिए डीप फ्रीजर खराब होना भारी नुकसान का कारण बन सकता है। सोनी रेफ्रिजरेशन एंड स्पेयर्स स्टॉक खराब होने से बचाने के लिए त्वरित आपातकालीन सेवा देता है।',
      ],
      issuesTitleEn: 'Critical Deep Freezer Issues We Solve',
      issuesTitleHi: 'गंभीर डीप फ्रीजर समस्याएं जिनका हम समाधान करते हैं',
      issues: [
        {
          titleEn: 'Loss of Sub-Zero Cooling',
          titleHi: 'सब-जीरो कूलिंग कम होना',
          descEn: 'Chamber temperature warming up above freezing point due to refrigerant gas leakage or restricted capillary tube.',
          descHi: 'गैस लीकेज या कैपिलरी ट्यूब ब्लॉकेज से फ्रीजर का तापमान बढ़ जाना।',
        },
        {
          titleEn: 'Compressor Overheating & Trip',
          titleHi: 'कंप्रेसर गर्म होकर बार-बार ट्रिप होना',
          descEn: 'Choked condenser ventilation grille, defective cooling fan motor, or low suction pressure overload.',
          descHi: 'कंडेनसर ग्रिल में धूल जमना, खराब कूलिंग फैन मोटर या प्रेशर ओवरलोड।',
        },
        {
          titleEn: 'Digital Controller / Thermostat Failure',
          titleHi: 'डिजिटल कंट्रोलर / थर्मोस्टेट खराबी',
          descEn: 'Inaccurate temperature readings on digital LED controllers (Dixell, Sub-zero) or stuck relay switches.',
          descHi: 'डिजिटल LED कंट्रोलर में गलत रीडिंग या चिपका हुआ रिले स्विच।',
        },
        {
          titleEn: 'Ice Choking & Internal Pipe Block',
          titleHi: 'आइस चोकिंग व पाइपलाइन ब्लॉकेज',
          descEn: 'Moisture inside the refrigeration line freezing at the expansion orifice, choking refrigerant flow.',
          descHi: 'रेफ्रिजरेशन लाइन में नमी जमने से गैस प्रवाह बाधित होना।',
        },
      ],
      solutionsTitleEn: 'Commercial Equipment Serviced',
      solutionsTitleHi: 'मरम्मत किए जाने वाले कमर्शियल उपकरण',
      solutions: [
        {
          strongEn: 'Hard-Top Chest Freezers (100L to 700L+):',
          strongHi: 'हार्ड-टॉप चेस्ट फ्रीजर (100L से 700L+):',
          textEn: 'Complete servicing of single and double lid commercial units (Blue Star, Voltas, Western, Haier).',
          textHi: 'सिंगल और डबल लिड कमर्शियल यूनिट्स (ब्लू स्टार, वोल्टास, वेस्टर्न, हायर) की संपूर्ण सर्विसिंग।',
        },
        {
          strongEn: 'Glass-Top Island & Display Freezers:',
          strongHi: 'ग्लास-टॉप आइलैंड व डिस्प्ले फ्रीजर:',
          textEn: 'Sliding glass lid repair, condensation prevention, and internal LED lighting restoration.',
          textHi: 'स्लाइडिंग ग्लास लिड रिपेयर और कंडेनसेशन समस्या का निवारण।',
        },
        {
          strongEn: 'Visicoolers & Beverage Chillers:',
          strongHi: 'विजिकूलर व बेवरेज चिलर:',
          textEn: 'Rapid chilling cycle restoration for soda and beverage display coolers in restaurants and convenience stores.',
          textHi: 'रेस्टोरेंट व दुकानों के कोल्ड ड्रिंक चिलर की तेज कूलिंग बहाली।',
        },
        {
          strongEn: 'Heavy-Duty Compressor Fitting:',
          strongHi: 'हैवी-ड्यूटी कंप्रेसर फिटिंग:',
          textEn: 'Installation of genuine Embraco, Tecumseh, Danfoss, and Kirloskar commercial refrigeration compressors.',
          textHi: 'असली Embraco, Tecumseh, Danfoss और Kirloskar कमर्शियल कंप्रेसर की फिटिंग।',
        },
        {
          strongEn: 'Internal Copper Coiling Overhaul:',
          strongHi: 'इंटरनल कॉपर कॉइलिंग ओवरहॉल:',
          textEn: 'When factory aluminum body coils develop hidden punctures, we engineer and braze heavy-gauge copper refrigeration coils for permanent leak protection.',
          textHi: 'एल्युमिनियम बॉडी कॉइल लीक होने पर स्थायी समाधान के लिए हैवी-गेज कॉपर कॉइल की फिटिंग।',
        },
      ],
      brandsText:
        'Blue Star, Voltas, Western, Haier, Rockwell, Trufrost, Celfrost, and Godrej commercial units across Padrauna, Kasia, and Kushinagar.',
      ctaBoxTitleEn: 'Commercial Freezer Breakdown Alert?',
      ctaBoxTitleHi: 'कमर्शियल फ्रीजर खराब होने की आपात स्थिति?',
      ctaBoxDescEn:
        'Call our Padrauna technician team immediately for priority emergency on-site technician dispatch.',
      ctaBoxDescHi:
        'अपनी दुकान पर प्राथमिकता और त्वरित तकनीशियन विजिट के लिए अभी कॉल करें।',
      sidebarCardTitleEn: 'Commercial Spares',
      sidebarCardDescEn:
        'Commercial fan motors, Emerson/Danfoss filter driers, capillary tubes, and digital sub-zero controllers in stock in Padrauna.',
    },
  },
  {
    id: 'spares',
    route: '/spare-parts',
    badgeEn: '100% Genuine',
    badgeHi: '100% असली',
    titleEn: 'Genuine HVAC & Appliance Spare Parts',
    titleHi: 'असली एसी व अप्लायंस स्पेयर पार्ट्स',
    shortDescEn:
      'Direct wholesaler and retailer of authentic cooling components in Padrauna: R32/R410/R134a refrigerants, copper tubing, capacitors, fan motors, PCB boards, and thermostats.',
    shortDescHi:
      'पडरौना में असली कूलिंग स्पेयर पार्ट्स के थोक एवं खुदरा विक्रेता: R32/R410/R134a गैस, कॉपर पाइप, कैपेसिटर, फैन मोटर, पीसीबी व थर्मोस्टेट।',
    featuresEn: [
      'Verified OEM replacement parts',
      'Wholesale & technician rates',
      'Ready local inventory in Padrauna',
    ],
    featuresHi: [
      'सत्यापित OEM असली पार्ट्स',
      'थोक एवं तकनीशियन विशेष दरें',
      'पडरौना में तुरंत स्टॉक उपलब्ध',
    ],
    image: sparesLuxurySvg,
    legacySvg: '/images/spare-parts.svg',
    waMessage: 'Hello Sony Refrigeration, I am inquiring about Spare Parts availability and price',
    seo: {
      title: 'Genuine Spare Parts in Padrauna | HVAC & Appliance Components | Sony Refrigeration',
      description:
        'Authorized wholesale & retail supplier of authentic HVAC & home appliance spare parts in Padrauna, Kushinagar since 1999. Refrigerants, copper tubing, compressors, capacitors & PCB boards. Call +91 7753054090.',
      keywords:
        'Spare Parts in Padrauna, AC Spares Kushinagar, Refrigerator Parts Padrauna, AC Refrigerant Gas R32 R410, Copper Pipe Coil Padrauna, HVAC Wholesale Uttar Pradesh',
    },
  },
];

export const BOOKING_SERVICE_OPTIONS = [
  {
    value: 'AC Repair & Service (Split / Window)',
    labelEn: 'AC Repair & Service (Split / Window)',
    labelHi: 'एसी रिपेयर एवं सर्विस (स्प्लिट / विंडो)',
  },
  {
    value: 'AC Gas Charging & Leak Fix',
    labelEn: 'AC Gas Charging & Leak Fix',
    labelHi: 'एसी गैस चार्जिंग एवं लीक रिपेयर',
  },
  {
    value: 'Refrigerator Repair (Single / Double Door)',
    labelEn: 'Refrigerator Repair (Single / Double Door)',
    labelHi: 'फ्रिज रिपेयर (सिंगल / डबल डोर)',
  },
  {
    value: 'Washing Machine Repair (Front / Top Load)',
    labelEn: 'Washing Machine Repair (Front / Top Load)',
    labelHi: 'वाशिंग मशीन रिपेयर (फ्रंट / टॉप लोड)',
  },
  {
    value: 'Microwave Oven Repair',
    labelEn: 'Microwave Oven Repair',
    labelHi: 'माइक्रोवेव ओवन रिपेयर',
  },
  {
    value: 'Commercial Deep Freezer Repair',
    labelEn: 'Commercial Deep Freezer Repair',
    labelHi: 'कमर्शियल डीप फ्रीजर रिपेयर',
  },
  {
    value: 'Spare Parts Purchase Enquiry',
    labelEn: 'Spare Parts Purchase Enquiry',
    labelHi: 'स्पेयर पार्ट्स खरीद पूछताछ',
  },
  {
    value: 'Other Appliance Repair',
    labelEn: 'Other Appliance Repair',
    labelHi: 'अन्य घरेलू उपकरण रिपेयर',
  },
];
