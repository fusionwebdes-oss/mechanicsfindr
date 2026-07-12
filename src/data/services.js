const services = [
  {
    slug: "mobile-mechanic",
    name: "Mobile Mechanic",
    title: "Mobile Mechanic Services Across England | MechanicsFindr",
    metaDesc: "Find a trusted mobile mechanic near you. Fully qualified mechanics come to your home or workplace. Competitive prices, guaranteed workmanship. Book online today.",
    shortDesc: "Professional mobile mechanics who come to your location",
    description: "Our network of fully qualified mobile mechanics covers every corner of England, bringing the garage to your doorstep. Whether you are at home, at work, or broken down on the roadside, our mobile mechanics arrive fully equipped with professional tools and diagnostic equipment to carry out repairs on-site. Every mobile mechanic in our network is fully insured, DBS checked, and holds recognised qualifications from IMI, ATA, or equivalent bodies. From simple brake pads to full engine diagnostics, our mobile mechanics handle it all without you needing to visit a garage.",
    howItWorks: "Simply enter your postcode on our website, select mobile mechanic services, and browse profiles of verified mechanics in your area. Choose a time that suits you, and the mechanic will come directly to your location with all the necessary tools and parts.",
    benefits: [
      "No need to travel to a garage",
      "Mechanics come to your home or workplace",
      "Fully equipped mobile workshops",
      "Competitive prices with no garage overheads",
      "Same-day and emergency callouts available",
      "All work guaranteed"
    ],
    faqs: [
      { q: "What can a mobile mechanic do?", a: "Mobile mechanics can handle most repairs and maintenance tasks including brake repairs, battery replacements, oil changes, diagnostics, clutch replacements, and much more. They arrive with professional-grade tools and equipment." },
      { q: "Are mobile mechanics qualified?", a: "Yes, all mobile mechanics on MechanicsFindr are fully qualified, holding IMI, ATA, or equivalent certifications. They are also fully insured and DBS checked for your peace of mind." },
      { q: "How much does a mobile mechanic cost?", a: "Mobile mechanic costs vary depending on the job, but they are typically cheaper than garage prices due to lower overheads. Get a free quote by entering your postcode and describing the work needed." },
      { q: "Can a mobile mechanic do an MOT?", a: "Mobile mechanics cannot perform MOT tests as these must be conducted at an authorised test centre. However, they can perform MOT preparation checks and repairs to help your vehicle pass." },
      { q: "Do mobile mechanics provide parts?", a: "Yes, most mobile mechanics can source and supply parts for your vehicle. Some mechanics prefer you to supply parts, while others include parts in their pricing. Check individual mechanic profiles for details." }
    ],
    icon: "🔧",
    averagePrice: "From £40/hr"
  },
  {
    slug: "car-servicing",
    name: "Car Servicing",
    title: "Car Servicing Near You | Book Online | MechanicsFindr",
    metaDesc: "Affordable car servicing from trusted garages and mobile mechanics across England. Interim, full, and major servicing. Free quotes, transparent pricing. Book now.",
    shortDesc: "Interim, full and major car servicing from trusted professionals",
    description: "Regular car servicing is essential for keeping your vehicle safe, reliable, and fuel-efficient. MechanicsFindr connects you with trusted garages and mobile mechanics offering interim, full, and manufacturer-level servicing across England. Our mechanics use genuine or OEM-equivalent parts and follow manufacturer service schedules to maintain your warranty. Every service includes a comprehensive multi-point check, oil and filter change, fluid top-ups, and a detailed report on your vehicle's condition.",
    howItWorks: "Enter your postcode, select car servicing, and compare local garages and mobile mechanics. Choose interim service for routine maintenance, full service for comprehensive checks, or major service for complete peace of mind. Book online in minutes.",
    benefits: [
      "Maintains manufacturer warranty",
      "Improves fuel efficiency",
      "Catches problems early",
      "Enhances vehicle safety",
      "Maintains resale value",
      "Flexible booking including weekends"
    ],
    faqs: [
      { q: "How often should I service my car?", a: "Most manufacturers recommend a full service every 12 months or 12,000 miles, whichever comes first. Interim services are recommended every 6 months or 6,000 miles for high-mileage drivers." },
      { q: "Does car servicing invalidate my warranty?", a: "No, as long as the service is carried out according to the manufacturer's schedule using appropriate parts. All garages and mechanics on MechanicsFindr follow manufacturer specifications." },
      { q: "What is the difference between interim and full service?", a: "An interim service typically includes oil and filter change plus basic checks. A full service includes everything in an interim service plus additional checks including brakes, suspension, tyres, lights, and fluid levels." },
      { q: "How long does a car service take?", a: "An interim service typically takes 1-2 hours, a full service takes 2-4 hours, and a major service can take 3-5 hours depending on the vehicle make and model." }
    ],
    icon: "🛢️",
    averagePrice: "From £89"
  },
  {
    slug: "mot-repairs",
    name: "MOT Repairs",
    title: "MOT Repairs & Preparation | Get Your Car MOT Ready | MechanicsFindr",
    metaDesc: "Expert MOT repairs and preparation services. Fix MOT failures fast with trusted mechanics across England. Free quotes, competitive prices. Book today.",
    shortDesc: "Expert repairs to help your vehicle pass its MOT test",
    description: "If your vehicle has failed its MOT or you want to ensure it passes first time, MechanicsFindr connects you with mechanics who specialise in MOT repairs and preparation. Our mechanics understand exactly what MOT testers look for and can quickly identify and fix issues with brakes, lights, tyres, suspension, emissions, and more. They provide transparent quotes before starting work and use quality parts to ensure lasting repairs.",
    howItWorks: "Enter your postcode and describe your MOT requirements. Whether you need pre-MOT preparation or post-failure repairs, our mechanics will provide a detailed quote and timeline. Many offer same-day service to get you back on the road quickly.",
    benefits: [
      "Specialists in common MOT failure points",
      "Fast turnaround on repairs",
      "Transparent pricing with no hidden costs",
      "Quality parts with guarantees",
      "Pre-MOT health checks available",
      "Help with retest preparation"
    ],
    faqs: [
      { q: "What are the most common MOT failures?", a: "The most common MOT failures are worn or damaged brakes, defective lights, tyre issues, suspension problems, and emissions failures. Regular maintenance can prevent most of these issues." },
      { q: "Can I drive my car after an MOT failure?", a: "You can drive your car if your existing MOT certificate is still valid. If it has expired, you can only drive to a pre-booked MOT appointment or to a garage for repairs." },
      { q: "How much do MOT repairs cost?", a: "MOT repair costs vary depending on what needs fixing. Minor repairs like bulb replacements can cost as little as £10-20, while major repairs like brake replacement can cost £100-300+. Get a free quote from local mechanics." },
      { q: "Do you offer free retests?", a: "Some garages offer free or discounted retests if repairs are carried out by them. Check individual mechanic profiles for retest policies." }
    ],
    icon: "📋",
    averagePrice: "From £30"
  },
  {
    slug: "brake-repairs",
    name: "Brake Repairs",
    title: "Brake Repairs Near Me | Expert Brake Service | MechanicsFindr",
    metaDesc: "Professional brake repairs from trusted mechanics. Brake pads, discs, calipers and fluid replacement. Free quotes, guaranteed work. Book online now.",
    shortDesc: "Complete brake system repairs and maintenance",
    description: "Your brakes are the most critical safety system on your vehicle. MechanicsFindr connects you with mechanics who specialise in all aspects of brake repair, from simple pad replacements to complete brake system overhauls. Our mechanics work on all vehicle makes and models, using quality parts that meet or exceed OEM specifications. They can diagnose brake issues including squealing, grinding, pulling, and soft pedal feel, and provide transparent pricing before any work begins.",
    howItWorks: "Enter your postcode, describe your brake concerns, and receive quotes from qualified mechanics in your area. Many offer free brake inspections to identify exactly what work is needed before committing to any repairs.",
    benefits: [
      "Critical safety system expertise",
      "Free brake inspections available",
      "Quality pads, discs and calipers",
      "Transparent upfront pricing",
      "Work guaranteed for 12 months",
      "Same-day service available"
    ],
    faqs: [
      { q: "How often should brake pads be replaced?", a: "Brake pads typically last 25,000-50,000 miles depending on driving style and conditions. City driving with frequent stops will wear pads faster than motorway driving." },
      { q: "What are the signs of worn brakes?", a: "Common signs include squealing or grinding noises, a soft or spongy brake pedal, the car pulling to one side when braking, vibration through the steering wheel, and the brake warning light coming on." },
      { q: "How much do brake repairs cost?", a: "Brake pad replacement typically costs £80-150 per axle, while disc replacement costs £100-200 per axle. Full brake system repairs can cost more. Get a free quote for your specific vehicle." },
      { q: "How long do brake repairs take?", a: "Most brake repairs can be completed in 1-3 hours. Mobile mechanics can often complete brake work at your location, saving you time and inconvenience." }
    ],
    icon: "🛑",
    averagePrice: "From £80"
  },
  {
    slug: "clutch-replacement",
    name: "Clutch Replacement",
    title: "Clutch Replacement & Repair | Expert Service | MechanicsFindr",
    metaDesc: "Professional clutch replacement and repair services. Expert mechanics for all vehicle types. Competitive prices, guaranteed work. Get a free quote today.",
    shortDesc: "Expert clutch replacement and repair for all vehicles",
    description: "A failing clutch can make your vehicle undriveable, so you need fast, reliable clutch repair from experienced mechanics. MechanicsFindr connects you with clutch specialists who have extensive experience with all vehicle makes and models. Whether you need a simple clutch adjustment, hydraulic system repair, or a complete clutch kit replacement, our mechanics provide expert service at competitive prices. They use quality clutch kits and components that meet or exceed original equipment specifications.",
    howItWorks: "Enter your postcode and describe your clutch symptoms. Our mechanics will diagnose the issue and provide a detailed quote for the repair. Many offer mobile clutch replacement, saving you the hassle of transporting a poorly vehicle to a garage.",
    benefits: [
      "Clutch specialists for all makes",
      "Complete clutch kit replacements",
      "Mobile clutch repair available",
      "Quality parts with warranties",
      "Competitive fixed-price quotes",
      "Fast turnaround times"
    ],
    faqs: [
      { q: "What are the signs of a failing clutch?", a: "Common signs include difficulty changing gears, a slipping clutch (engine revs rise but speed doesn't increase), a spongy or stiff clutch pedal, grinding or squealing noises, and the clutch biting point moving higher." },
      { q: "How long does a clutch replacement take?", a: "A clutch replacement typically takes 3-6 hours depending on the vehicle. Some vehicles require the engine or gearbox to be removed, which can take longer." },
      { q: "How much does a clutch replacement cost?", a: "Clutch replacement costs vary significantly by vehicle make and model. Typically, expect to pay £400-800 including parts and labour for a standard clutch kit replacement." },
      { q: "Can a clutch be repaired or does it need replacing?", a: "In some cases, clutch issues can be resolved with adjustments or hydraulic system repairs. A qualified mechanic can diagnose whether a full replacement is needed or if a simpler fix will suffice." }
    ],
    icon: "⚙️",
    averagePrice: "From £400"
  },
  {
    slug: "battery-replacement",
    name: "Battery Replacement",
    title: "Car Battery Replacement | Fast & Affordable | MechanicsFindr",
    metaDesc: "Fast car battery replacement near you. Test, supply and fit batteries for all vehicles. Free battery health check. Book online or call today.",
    shortDesc: "Fast battery testing, supply and fitting for all vehicles",
    description: "A dead or dying battery is one of the most common car problems, leaving you stranded and stressed. MechanicsFindr connects you with mechanics who provide fast, reliable battery replacement services at your home, workplace, or roadside. Our mechanics carry a range of batteries for all vehicle types and can test your existing battery to determine whether replacement is truly needed. They also check the charging system to ensure your new battery lasts as long as possible.",
    howItWorks: "Enter your postcode and request a battery replacement. A mechanic will come to your location, test your battery, and if replacement is needed, fit a new one on the spot. The whole process typically takes less than 30 minutes.",
    benefits: [
      "Same-day mobile battery replacement",
      "Batteries for all vehicle types",
      "Free battery health checks",
      "Charging system testing included",
      "Old battery recycled responsibly",
      "24/7 emergency callout available"
    ],
    faqs: [
      { q: "How long does a car battery last?", a: "Most car batteries last 3-5 years, though this depends on climate, driving habits, and vehicle electronics. Short journeys and extreme temperatures can reduce battery life." },
      { q: "Can you replace my battery at my location?", a: "Yes, our mobile mechanics come to your home, workplace, or roadside location with batteries for all major vehicle types. Most replacements take less than 30 minutes." },
      { q: "How do I know if I need a new battery?", a: "Signs of a failing battery include slow engine cranking, dim headlights, electrical issues, the battery warning light, and needing frequent jump starts. Our mechanics can test your battery to confirm." },
      { q: "Do you recycle old batteries?", a: "Yes, all our mechanics responsibly recycle old batteries as required by environmental regulations. There is no extra charge for battery disposal." }
    ],
    icon: "🔋",
    averagePrice: "From £60"
  },
  {
    slug: "diagnostics",
    name: "Diagnostics",
    title: "Car Diagnostic Testing Near Me | Expert Diagnostics | MechanicsFindr",
    metaDesc: "Professional car diagnostic testing and fault finding. Advanced diagnostic equipment for all makes. Identify problems fast. Book a diagnostic check today.",
    shortDesc: "Advanced diagnostic testing to identify vehicle faults",
    description: "Modern vehicles are controlled by complex computer systems that store fault codes when something goes wrong. MechanicsFindr connects you with mechanics who use professional-grade diagnostic equipment to read these codes, identify faults, and provide accurate repair solutions. Our diagnostic services cover engine management, transmission, ABS, airbag systems, electrical faults, and more. Rather than guessing what is wrong, our mechanics use data-driven diagnostics to pinpoint the exact issue, saving you time and money.",
    howItWorks: "Enter your postcode and describe the symptoms or warning lights you are experiencing. A diagnostic specialist will come to your location with professional scanning equipment, read fault codes, and provide a detailed diagnosis with recommended repairs.",
    benefits: [
      "Professional-grade diagnostic equipment",
      "All vehicle makes and models covered",
      "Accurate fault identification",
      "Detailed diagnostic reports",
      "Mobile diagnostics available",
      "Cost-effective compared to main dealers"
    ],
    faqs: [
      { q: "What is a car diagnostic test?", a: "A diagnostic test connects to your vehicle's onboard computer to read fault codes and system data. It identifies problems with the engine, transmission, brakes, electrical systems, and other components." },
      { q: "Why is my engine warning light on?", a: "The engine warning light can indicate many issues from a loose fuel cap to serious engine problems. A diagnostic test will read the specific fault code to identify the exact cause." },
      { q: "How much does a diagnostic test cost?", a: "Diagnostic tests typically cost £40-80 depending on the complexity. Many mechanics will deduct the diagnostic fee from the repair cost if you proceed with the repairs." },
      { q: "Can diagnostics be done at my location?", a: "Yes, our mobile mechanics carry professional diagnostic equipment and can perform comprehensive diagnostics at your home, workplace, or roadside location." }
    ],
    icon: "🔍",
    averagePrice: "From £40"
  },
  {
    slug: "oil-change",
    name: "Oil Change",
    title: "Car Oil Change Service | Fast & Affordable | MechanicsFindr",
    metaDesc: "Professional car oil change service. Engine oil and filter replacement for all vehicles. Mobile service available. Book your oil change today.",
    shortDesc: "Professional oil and filter changes at your convenience",
    description: "Regular oil changes are the single most important maintenance task for your engine. MechanicsFindr connects you with mechanics who provide fast, professional oil change services using the correct grade and type of oil for your vehicle. Our mechanics also replace the oil filter, check fluid levels, and perform a basic vehicle health check during every oil change service. They use quality oils that meet manufacturer specifications, whether you need conventional, synthetic, or high-mileage oil.",
    howItWorks: "Enter your postcode, select your vehicle details, and book an oil change. A mechanic will come to your location with the correct oil and filter for your vehicle, complete the oil change, and dispose of the old oil responsibly.",
    benefits: [
      "Correct oil grade for your vehicle",
      "Oil filter replaced every time",
      "Old oil disposed of responsibly",
      "Mobile service at your location",
      "Quick 30-minute service",
      "Quality oils and filters used"
    ],
    faqs: [
      { q: "How often should I change my oil?", a: "This depends on your vehicle and oil type. Conventional oil should be changed every 3,000-5,000 miles, while synthetic oil can last 7,500-15,000 miles. Check your owner's manual for manufacturer recommendations." },
      { q: "What type of oil does my car need?", a: "The correct oil grade is specified in your owner's manual. Our mechanics will use the exact grade and type recommended by your vehicle manufacturer." },
      { q: "How long does an oil change take?", a: "A standard oil change takes approximately 30 minutes. Mobile oil changes may take slightly longer depending on access and conditions at your location." },
      { q: "Do you recycle used oil?", a: "Yes, all used oil is collected and recycled in accordance with environmental regulations. There is no extra charge for oil disposal." }
    ],
    icon: "🛢️",
    averagePrice: "From £45"
  },
  {
    slug: "alternator-repairs",
    name: "Alternator Repairs",
    title: "Alternator Repair & Replacement | MechanicsFindr",
    metaDesc: "Expert alternator repair and replacement services. Diagnose and fix charging system faults. Free quotes from trusted mechanics. Book online now.",
    shortDesc: "Alternator testing, repair and replacement services",
    description: "Your alternator keeps your battery charged and powers your vehicle's electrical systems while the engine is running. A failing alternator can leave you with a flat battery and a vehicle that won't start. MechanicsFindr connects you with mechanics who can diagnose alternator problems, repair faulty components, or replace the entire unit with quality parts. Our mechanics carry common alternator units and can often complete the replacement at your location.",
    howItWorks: "Enter your postcode and describe your symptoms, such as battery warning light, dimming lights, or electrical issues. A mechanic will diagnose the alternator and provide a repair or replacement quote.",
    benefits: [
      "Expert charging system diagnosis",
      "Alternator repair or replacement",
      "Quality replacement units available",
      "Mobile service available",
      "Voltage testing included",
      "12-month warranty on parts"
    ],
    faqs: [
      { q: "What are the signs of a failing alternator?", a: "Common signs include the battery warning light on the dashboard, dimming headlights, electrical malfunctions, unusual grinding noises, and a dead battery despite being recently replaced." },
      { q: "How long does alternator replacement take?", a: "Alternator replacement typically takes 1-3 hours depending on the vehicle make and model and the accessibility of the alternator." },
      { q: "Can a failing alternator damage my battery?", a: "Yes, a failing alternator can overcharge or undercharge the battery, significantly reducing its lifespan. It is best to address alternator issues promptly." }
    ],
    icon: "⚡",
    averagePrice: "From £120"
  },
  {
    slug: "starter-motors",
    name: "Starter Motor Repair",
    title: "Starter Motor Repair & Replacement | MechanicsFindr",
    metaDesc: "Professional starter motor repair and replacement. Fast diagnosis and fix for starting problems. Competitive prices. Get a free quote today.",
    shortDesc: "Starter motor diagnosis, repair and replacement",
    description: "When you turn the key and nothing happens, or you hear a clicking noise, your starter motor may be at fault. MechanicsFindr connects you with mechanics who specialise in starter motor diagnosis and repair. They can determine whether the starter motor needs repair or replacement and carry out the work efficiently, often at your location. Our mechanics use quality starter motors that meet original equipment specifications.",
    howItWorks: "Enter your postcode and describe your starting issues. A mechanic will diagnose the problem, determine if it is the starter motor or a related component, and provide a clear quote for the repair.",
    benefits: [
      "Expert starting system diagnosis",
      "Starter motor repair or replacement",
      "Quality parts with warranty",
      "Mobile service available",
      "Fast turnaround",
      "Transparent pricing"
    ],
    faqs: [
      { q: "How do I know if my starter motor is faulty?", a: "Common symptoms include a clicking noise when turning the key, the engine not cranking, intermittent starting issues, the starter spinning but not engaging, and smoke from the starter motor area." },
      { q: "Can a starter motor be repaired?", a: "In some cases, starter motors can be repaired, especially if the issue is with the solenoid or brushes. A qualified mechanic can advise whether repair or replacement is more cost-effective." },
      { q: "How long does starter motor replacement take?", a: "Starter motor replacement typically takes 1-3 hours depending on the vehicle. Some vehicles have easily accessible starters, while others may require more disassembly." }
    ],
    icon: "🔌",
    averagePrice: "From £100"
  },
  {
    slug: "suspension",
    name: "Suspension Repairs",
    title: "Suspension Repair & Replacement | MechanicsFindr",
    metaDesc: "Expert suspension repairs near you. Shock absorbers, springs, bushes and full suspension checks. Free inspections. Book a suspension check today.",
    shortDesc: "Complete suspension system repair and maintenance",
    description: "Your suspension system affects your vehicle's handling, comfort, and safety. Worn suspension components can cause uneven tyre wear, poor handling, and longer braking distances. MechanicsFindr connects you with mechanics who can diagnose and repair all suspension components including shock absorbers, coil springs, anti-roll bar links, ball joints, track rod ends, and suspension bushes. They use quality parts and provide thorough suspension inspections.",
    howItWorks: "Enter your postcode and describe any suspension symptoms such as a bouncy ride, knocking noises, or uneven tyre wear. A mechanic will inspect your suspension system and recommend necessary repairs.",
    benefits: [
      "Comprehensive suspension inspections",
      "All suspension components serviced",
      "Quality shock absorbers and springs",
      "Improved handling and safety",
      "Mobile service available",
      "4-wheel alignment available"
    ],
    faqs: [
      { q: "What are the signs of worn suspension?", a: "Common signs include excessive bouncing after bumps, knocking or clunking noises, the vehicle pulling to one side, uneven tyre wear, and a nose-diving sensation when braking." },
      { q: "How often should suspension be checked?", a: "It is recommended to have your suspension inspected every 12,000 miles or annually. More frequent checks may be needed if you drive on rough roads." },
      { q: "How much do suspension repairs cost?", a: "Costs vary depending on the component. Shock absorber replacement typically costs £100-250 per pair, while coil spring replacement costs £80-200. Get a free quote for your specific vehicle." }
    ],
    icon: "🔩",
    averagePrice: "From £80"
  },
  {
    slug: "exhaust-repairs",
    name: "Exhaust Repairs",
    title: "Exhaust Repair & Replacement | MechanicsFindr",
    metaDesc: "Professional exhaust repair and replacement services. Fix exhaust leaks, blown boxes and catalytic converter issues. Free quotes. Book online today.",
    shortDesc: "Exhaust system repairs, replacement and MOT preparation",
    description: "A damaged exhaust can cause noise pollution, fail MOT tests, and even allow dangerous fumes into the cabin. MechanicsFindr connects you with mechanics who can repair or replace any part of your exhaust system, from the manifold to the tailpipe. They handle exhaust box replacement, pipe repairs, catalytic converter issues, diesel particulate filter problems, and flexi pipe repairs. Our mechanics use quality exhaust components and can often complete repairs at your location.",
    howItWorks: "Enter your postcode and describe your exhaust issue, whether it is noise, smells, or a failed MOT. A mechanic will diagnose the problem and provide a quote for repair or replacement.",
    benefits: [
      "Full exhaust system repairs",
      "Catalytic converter replacement",
      "DPF cleaning and repair",
      "MOT exhaust preparation",
      "Quality components used",
      "Mobile exhaust repairs available"
    ],
    faqs: [
      { q: "How do I know if my exhaust has a problem?", a: "Common signs include increased engine noise, rattling sounds, a smell of exhaust fumes, reduced fuel economy, and failed MOT emissions tests." },
      { q: "How long do exhaust systems last?", a: "Modern exhaust systems typically last 5-8 years, though this depends on driving conditions, climate, and the quality of the original exhaust." },
      { q: "Can exhaust problems cause an MOT failure?", a: "Yes, exhaust leaks, excessive noise, and emissions failures are all common MOT failure reasons. Getting exhaust issues fixed before your MOT can prevent failure." }
    ],
    icon: "💨",
    averagePrice: "From £50"
  },
  {
    slug: "air-conditioning",
    name: "Air Conditioning",
    title: "Car Air Conditioning Repair & Recharge | MechanicsFindr",
    metaDesc: "Car air conditioning repair, recharge and service. Fix weak cooling, strange smells and leaks. Professional AC service from £49. Book now.",
    shortDesc: "Air conditioning repair, recharge and maintenance services",
    description: "A properly functioning air conditioning system keeps you comfortable in all seasons and helps demist windows in winter. Over time, your car's AC loses refrigerant gas and needs recharging. MechanicsFindr connects you with mechanics who provide air conditioning recharge, leak detection, component repair, and full system servicing. They use modern AC machines to correctly diagnose and service your system, ensuring optimal cooling performance.",
    howItWorks: "Enter your postcode and request an air conditioning service. A mechanic will check your system for leaks, test performance, recharge the refrigerant gas, and add UV dye for future leak detection if needed.",
    benefits: [
      "Professional AC recharge service",
      "Leak detection and repair",
      "Antibacterial treatment available",
      "All refrigerant types serviced",
      "Mobile AC service available",
      "Improved cooling and demisting"
    ],
    faqs: [
      { q: "How often should I recharge my car air conditioning?", a: "It is recommended to recharge your car's air conditioning every 2-3 years to maintain optimal performance and prevent component damage from lack of lubrication." },
      { q: "Why is my air conditioning not cold?", a: "The most common cause is low refrigerant gas. Other causes include a faulty compressor, blocked condenser, electrical faults, or leaks in the system." },
      { q: "How long does an AC recharge take?", a: "A standard air conditioning recharge takes approximately 30-60 minutes. If leak detection or repairs are needed, this may take longer." },
      { q: "Does air conditioning affect fuel economy?", a: "Running air conditioning can increase fuel consumption by 5-10%, though modern systems are very efficient. However, the fuel used is typically less than driving with windows open at motorway speeds." }
    ],
    icon: "❄️",
    averagePrice: "From £49"
  },
  {
    slug: "tyres",
    name: "Tyres",
    title: "Car Tyres | Fitting, Replacement & Repair | MechanicsFindr",
    metaDesc: "Professional tyre fitting and replacement. All sizes and brands available. Competitive prices, expert fitting. Book your tyre service today.",
    shortDesc: "Tyre supply, fitting, repair and balancing services",
    description: "Your tyres are the only contact between your vehicle and the road, making them critical for safety, handling, and fuel efficiency. MechanicsFindr connects you with mechanics who supply and fit tyres for all vehicle types at competitive prices. They carry a wide range of tyres from budget to premium brands and can advise on the best tyres for your driving style and budget. Services include tyre fitting, balancing, puncture repair, and tyre pressure monitoring system (TPMS) service.",
    howItWorks: "Enter your tyre size or vehicle registration, browse available tyres from budget to premium options, and book a fitting appointment. A mechanic will fit and balance your new tyres at your chosen location.",
    benefits: [
      "Wide range of brands and sizes",
      "Budget to premium options",
      "Professional fitting and balancing",
      "Puncture repairs available",
      "TPMS sensor service",
      "Mobile tyre fitting available"
    ],
    faqs: [
      { q: "What is the legal minimum tyre tread depth in the UK?", a: "The legal minimum tread depth in the UK is 1.6mm across the central three-quarters of the tyre. However, it is recommended to replace tyres at 3mm for optimal wet weather performance." },
      { q: "How often should I replace my tyres?", a: "Tyre lifespan depends on driving style, mileage, and conditions. Most tyres last 20,000-40,000 miles. Check tread depth regularly and replace when reaching the legal minimum." },
      { q: "Do I need to replace tyres in pairs?", a: "It is recommended to replace tyres in pairs on the same axle to maintain balanced handling. If one tyre is significantly worn, the other on the same axle should usually be replaced too." },
      { q: "Can you repair a punctured tyre?", a: "Minor punctures in the tread area can usually be repaired safely. Punctures in the sidewall or shoulder of the tyre cannot be repaired and the tyre must be replaced." }
    ],
    icon: "🛞",
    averagePrice: "From £40/tyre"
  },
  {
    slug: "wheel-alignment",
    name: "Wheel Alignment",
    title: "Wheel Alignment & Tracking Near Me | MechanicsFindr",
    metaDesc: "Professional wheel alignment and tracking service. Correct alignment improves tyre life and fuel economy. Book a 4-wheel alignment today.",
    shortDesc: "Precision wheel alignment and tracking services",
    description: "Correct wheel alignment is essential for even tyre wear, optimal handling, and fuel efficiency. Misaligned wheels cause your tyres to wear unevenly and prematurely, and can make your vehicle pull to one side. MechanicsFindr connects you with mechanics who use professional 4-wheel alignment equipment to accurately measure and adjust your wheel angles to manufacturer specifications. This precision alignment extends tyre life and improves your driving experience.",
    howItWorks: "Enter your postcode and book a wheel alignment service. A mechanic will use laser alignment equipment to measure all four wheels and adjust camber, caster, and toe angles to manufacturer specifications.",
    benefits: [
      "Precision 4-wheel laser alignment",
      "Extends tyre life significantly",
      "Improves fuel efficiency",
      "Corrects pulling and drifting",
      "Manufacturer specification settings",
      "Quick 30-60 minute service"
    ],
    faqs: [
      { q: "How do I know if my wheels need aligning?", a: "Common signs include the vehicle pulling to one side, uneven or rapid tyre wear, a steering wheel that is off-centre when driving straight, and squealing tyres when turning." },
      { q: "How often should I get a wheel alignment?", a: "It is recommended to get a wheel alignment every 12 months or 10,000 miles, or whenever you notice uneven tyre wear or handling changes. Alignment should also be checked after hitting a kerb or pothole." },
      { q: "How long does wheel alignment take?", a: "A standard 4-wheel alignment takes approximately 30-60 minutes. More complex adjustments or vehicles with adjustable suspension may take longer." },
      { q: "Does wheel alignment save fuel?", a: "Yes, correctly aligned wheels reduce rolling resistance, which can improve fuel efficiency by 3-5%. The savings add up over the life of your tyres." }
    ],
    icon: "🎯",
    averagePrice: "From £40"
  },
  {
    slug: "timing-belt",
    name: "Timing Belt Replacement",
    title: "Timing Belt Replacement | Expert Service | MechanicsFindr",
    metaDesc: "Professional timing belt replacement. Critical engine maintenance by expert mechanics. Competitive prices, guaranteed work. Book your timing belt service.",
    shortDesc: "Timing belt and cam belt replacement services",
    description: "The timing belt is one of the most critical components in your engine, synchronising the rotation of the crankshaft and camshaft. If a timing belt snaps, it can cause catastrophic engine damage costing thousands to repair. MechanicsFindr connects you with experienced mechanics who can replace your timing belt at the correct interval, usually every 60,000-100,000 miles depending on the manufacturer. They typically replace the water pump, tensioners, and idler pulleys at the same time for complete peace of mind.",
    howItWorks: "Enter your postcode and your vehicle details. A mechanic will confirm the correct replacement interval for your vehicle, provide a detailed quote, and schedule the work. Timing belt replacement is usually carried out at a garage due to the complexity of the job.",
    benefits: [
      "Prevents catastrophic engine damage",
      "Complete kit replacement (belt, tensioners, water pump)",
      "Manufacturer-recommended intervals",
      "Quality OE-equivalent parts",
      "Detailed inspection included",
      "Service history documentation"
    ],
    faqs: [
      { q: "How often should the timing belt be replaced?", a: "Replacement intervals vary by manufacturer, typically every 60,000-100,000 miles or 5-7 years. Check your owner's manual for the specific interval for your vehicle." },
      { q: "What happens if the timing belt snaps?", a: "If the timing belt snaps on an interference engine, the pistons can hit the valves, causing severe and expensive engine damage. This is why timely replacement is critical." },
      { q: "How long does timing belt replacement take?", a: "Timing belt replacement typically takes 3-6 hours depending on the vehicle. It is a complex job that requires experience and precision." },
      { q: "Should the water pump be replaced with the timing belt?", a: "Yes, it is highly recommended. The water pump is usually driven by the timing belt and if it fails, it can damage the new belt. Replacing both together saves labour costs and provides peace of mind." }
    ],
    icon: "⏱️",
    averagePrice: "From £250"
  },
  {
    slug: "dpf-cleaning",
    name: "DPF Cleaning",
    title: "DPF Cleaning & Regeneration | Diesel Particulate Filter | MechanicsFindr",
    metaDesc: "Professional DPF cleaning and regeneration services. Fix DPF warning lights and restore performance. Expert diesel mechanics. Book online today.",
    shortDesc: "DPF cleaning, regeneration and replacement services",
    description: "The Diesel Particulate Filter (DPF) captures soot from diesel engine exhaust, but it can become blocked over time, especially with frequent short journeys. A blocked DPF reduces engine performance, increases fuel consumption, and can trigger limp mode. MechanicsFindr connects you with diesel specialists who provide professional DPF cleaning, forced regeneration, and replacement services. They use advanced cleaning equipment that restores your DPF to near-original condition at a fraction of the cost of replacement.",
    howItWorks: "Enter your postcode and describe your DPF symptoms, such as warning lights, power loss, or high fuel consumption. A DPF specialist will diagnose the issue and recommend cleaning, regeneration, or replacement as appropriate.",
    benefits: [
      "Professional DPF cleaning equipment",
      "Restores original DPF performance",
      "Much cheaper than replacement",
      "Fixes DPF warning lights",
      "Improves fuel economy",
      "Mobile DPF cleaning available"
    ],
    faqs: [
      { q: "What is a DPF and why does it need cleaning?", a: "A DPF (Diesel Particulate Filter) captures soot from diesel exhaust. Over time it becomes blocked and needs cleaning or regeneration to restore flow and prevent engine performance issues." },
      { q: "How do I know if my DPF is blocked?", a: "Common signs include the DPF warning light, reduced engine power, increased fuel consumption, the engine going into limp mode, and excessive exhaust smoke." },
      { q: "How much does DPF cleaning cost?", a: "Professional DPF cleaning typically costs £100-300, which is significantly cheaper than DPF replacement which can cost £1,000-3,000+." },
      { q: "Can I prevent DPF blockages?", a: "Regular motorway driving at sustained speeds allows the DPF to regenerate naturally. Avoiding excessive short journeys and using the correct oil helps prevent premature blockages." }
    ],
    icon: "🌀",
    averagePrice: "From £100"
  },
  {
    slug: "recovery",
    name: "Recovery Services",
    title: "Vehicle Recovery & Breakdown Assistance | MechanicsFindr",
    metaDesc: "Fast vehicle recovery and breakdown assistance across England. Home start, roadside repair, and vehicle transport. Available 24/7. Call now.",
    shortDesc: "24/7 vehicle recovery and breakdown assistance",
    description: "Breaking down is stressful, but MechanicsFindr connects you with recovery services that get you and your vehicle to safety quickly. Our network provides roadside assistance, home start services, vehicle transport, and recovery to your chosen garage or destination. Whether you have a flat battery, flat tyre, mechanical breakdown, or accident, our recovery partners respond quickly across England. They handle everything from motorcycles to commercial vehicles.",
    howItWorks: "Enter your postcode and describe your situation. A recovery operator will be dispatched to your location as quickly as possible. They can attempt roadside repairs or transport your vehicle to a garage of your choice.",
    benefits: [
      "24/7 availability",
      "Rapid response times",
      "Roadside repairs where possible",
      "Vehicle transport to any destination",
      "All vehicle types covered",
      "Nationwide coverage"
    ],
    faqs: [
      { q: "How quickly can you respond to a breakdown?", a: "Response times vary by location and demand, but we aim to reach you within 30-60 minutes in urban areas and within 60-90 minutes in rural areas." },
      { q: "Can you transport my vehicle to my preferred garage?", a: "Yes, our recovery operators will transport your vehicle to any destination of your choice, whether it is your preferred garage, your home, or another location." },
      { q: "What vehicles can you recover?", a: "Our recovery network covers cars, vans, motorcycles, and light commercial vehicles. For specialist or heavy vehicles, please describe your vehicle when requesting assistance." },
      { q: "Do you offer breakdown cover subscriptions?", a: "MechanicsFindr primarily offers pay-per-use recovery services. However, some of our partner operators may offer breakdown cover plans. Check individual profiles for details." }
    ],
    icon: "🚛",
    averagePrice: "From £50"
  },
  {
    slug: "hybrid-repairs",
    name: "Hybrid Vehicle Repairs",
    title: "Hybrid Vehicle Repair & Servicing | Expert Mechanics | MechanicsFindr",
    metaDesc: "Specialist hybrid vehicle repair and servicing. Expert mechanics trained in hybrid technology. Battery health checks, brake repairs and more. Book now.",
    shortDesc: "Specialist repair and maintenance for hybrid vehicles",
    description: "Hybrid vehicles require specialist knowledge combining traditional mechanical skills with high-voltage electrical expertise. MechanicsFindr connects you with mechanics who are trained and experienced in hybrid vehicle technology. They can service and repair both the petrol/diesel engine and the electric motor, battery pack, regenerative braking system, and hybrid-specific components. From Toyota Prius to BMW i3, our hybrid specialists have the skills and equipment to maintain your vehicle correctly and safely.",
    howItWorks: "Enter your postcode and select hybrid vehicle services. Our hybrid-trained mechanics will diagnose and repair your vehicle using specialist equipment designed for high-voltage hybrid systems.",
    benefits: [
      "Hybrid-trained specialist mechanics",
      "High-voltage safety certified",
      "Hybrid battery diagnostics",
      "Regenerative brake system service",
      "All hybrid makes and models",
      "Correct hybrid-specific parts"
    ],
    faqs: [
      { q: "Do hybrid vehicles need special maintenance?", a: "Hybrid vehicles need both traditional engine maintenance and hybrid-specific checks including battery health, high-voltage system inspection, and regenerative brake system service." },
      { q: "How long do hybrid batteries last?", a: "Most hybrid batteries last 8-15 years or 100,000-150,000 miles. Proper maintenance and driving habits can extend battery life significantly." },
      { q: "Are hybrid repairs more expensive?", a: "Some hybrid-specific repairs can be more expensive due to specialist parts and knowledge required. However, hybrid vehicles generally have lower running costs with fewer brake replacements and better fuel economy." }
    ],
    icon: "🔋",
    averagePrice: "From £60"
  },
  {
    slug: "electric-vehicle-repairs",
    name: "Electric Vehicle Repairs",
    title: "Electric Vehicle Repair & Servicing | MechanicsFindr",
    metaDesc: "Expert electric vehicle repair and servicing. EV-trained mechanics for all electric car brands. Battery, motor and charging system repairs. Book online.",
    shortDesc: "Expert repair and maintenance for electric vehicles",
    description: "Electric vehicles are revolutionising motoring, but they still need expert maintenance and repair. MechanicsFindr connects you with EV-trained mechanics who understand the unique requirements of fully electric vehicles. From battery diagnostics and thermal management to electric motor servicing, brake fluid changes, and tyre management, our EV specialists have the training and equipment to work safely and effectively on all electric vehicle brands including Tesla, Nissan, BMW, Volkswagen, and more.",
    howItWorks: "Enter your postcode and select electric vehicle services. Our EV-trained mechanics will service or repair your electric vehicle using specialist high-voltage equipment and following manufacturer procedures.",
    benefits: [
      "EV-trained and certified mechanics",
      "High-voltage safety protocols",
      "Battery health diagnostics",
      "Electric motor servicing",
      "Charging system diagnosis",
      "All EV brands covered"
    ],
    faqs: [
      { q: "Do electric vehicles need servicing?", a: "Yes, electric vehicles need regular servicing including brake fluid changes, tyre rotation, cabin filter replacement, coolant checks, and battery system diagnostics. The interval is typically every 12 months or 12,000 miles." },
      { q: "What maintenance do EVs need?", a: "EV maintenance includes brake fluid replacement, coolant system service, tyre management, cabin air filter, wiper blades, and battery health checks. They need less maintenance than combustion engine vehicles overall." },
      { q: "Can EV batteries be repaired?", a: "In many cases, EV battery issues can be diagnosed and individual modules can be replaced without replacing the entire pack. Our EV specialists can assess battery health and recommend the most cost-effective solution." },
      { q: "How long do EV batteries last?", a: "Most EV batteries are designed to last 10-20 years and typically retain 70-80% capacity after 100,000+ miles. Battery degradation is gradual and modern battery management systems help maximise lifespan." }
    ],
    icon: "⚡",
    averagePrice: "From £70"
  }
];

module.exports = services;
