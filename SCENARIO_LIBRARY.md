# Scenario Library & Content Design
## Fire/EMS Dynamic Scenario Generator

**Date:** August 28, 2025  
**Version:** 1.0

---

## 🔥 FIRE SCENARIOS

### Structure Fires

#### 1. Residential Scenarios
**Single Family Dwelling Fire**
- **Base Setup**: Kitchen fire in 2-story colonial home
- **Dynamic Variables**: 
  - Time of day (affects occupancy)
  - Weather conditions (wind affects fire spread)
  - Home construction (wood frame vs. masonry)
  - Water supply availability
- **Branching Events**:
  - Occupant trapped → Search & rescue operations
  - Basement involvement → Below grade operations
  - Exposure threat → Defensive operations
  - Water supply issues → Tanker operations

**Multi-Family Dwelling Fire**
- **Base Setup**: Apartment fire with potential for multiple casualties
- **Complexity Factors**:
  - Multiple units affected
  - Evacuation challenges
  - Stairwell smoke conditions
  - Utility shutoffs

**High-Rise Fire**
- **Base Setup**: Office building fire on upper floors
- **Advanced Challenges**:
  - Elevator operations
  - Stairwell pressurization
  - Water supply logistics
  - Command post setup

#### 2. Commercial/Industrial Scenarios
**Warehouse Fire**
- **Variables**: Storage contents, building size, sprinkler systems
- **Complications**: Roof collapse potential, hazardous materials

**Restaurant Fire**
- **Focus**: Kitchen fire suppression, grease fires, occupant evacuation
- **Dynamic Elements**: Cooking equipment, propane systems, crowded conditions

---

## 🚑 EMS SCENARIOS

### Medical Emergencies

#### 1. Cardiac Events
**Adult Cardiac Arrest**
- **Base Setup**: Witnessed collapse in public location
- **Variables**:
  - Bystander CPR quality
  - Response time factors
  - Underlying medical conditions
  - Family dynamics
- **Progression**: 
  - Initial assessment → CPR/AED → Advanced life support → Transport decisions
  - **Complications**: Difficult airway, IV access challenges, family interference

**Pediatric Emergency**
- **Setup**: Child with respiratory distress
- **Emotional Factors**: Parent anxiety, communication challenges
- **Medical Complexity**: Age-appropriate treatments, dosing calculations

#### 2. Trauma Scenarios
**Motor Vehicle Accident**
- **Variables**: Vehicle type, speed, restraint use, weather
- **Injury Patterns**: Multi-system trauma, entrapment, multiple patients
- **Resource Needs**: Extrication, helicopter transport, trauma center

**Workplace Injury**
- **Industrial Settings**: Construction site, factory, office
- **Injury Types**: Falls, machinery accidents, chemical exposure
- **Scene Safety**: Ongoing hazards, OSHA compliance

#### 3. Mass Casualty Events
**Multi-Vehicle Pile-up**
- **Complexity**: Triage decisions, resource allocation, command structure
- **Dynamic Elements**: Weather worsening, fuel spills, trapped victims

**Building Collapse**
- **Challenge**: Urban search and rescue, extended operations
- **Coordination**: Multiple agencies, technical rescue teams

---

## 🏔 TECHNICAL RESCUE SCENARIOS

### High-Angle Rescue
**Cliff Rescue**
- **Setup**: Hiker fall on popular trail
- **Technical Elements**: Rope systems, patient packaging, weather factors
- **Logistics**: Equipment transport, staging areas, medical care at height

### Confined Space Rescue
**Trench Collapse**
- **Complexity**: Soil conditions, utilities, victim accessibility
- **Safety Focus**: Atmospheric monitoring, shoring systems, team safety

### Water Rescue
**Swift Water Rescue**
- **Variables**: Water level, temperature, current speed
- **Victim Factors**: Hypothermia, trauma, panic response
- **Resource Deployment**: Boat teams, shore-based rescue, dive teams

---

## ☢️ HAZMAT SCENARIOS

### Chemical Emergencies
**Industrial Chemical Spill**
- **Variables**: Chemical type, quantity, weather conditions
- **Response Elements**: Identification, containment, decontamination
- **Public Safety**: Evacuation zones, shelter-in-place decisions

**Transportation Incident**
- **Setup**: Truck accident with unknown chemical
- **Challenges**: Product identification, leak control, environmental impact

### Biological/Radiological
**Unknown Powder Incident**
- **Focus**: Detection, isolation, decontamination procedures
- **Multi-Agency**: FBI, public health, environmental agencies

---

## 🌊 NATURAL DISASTER SCENARIOS

### Weather-Related Emergencies
**Hurricane Response**
- **Phases**: Pre-storm preparation, during storm operations, post-storm recovery
- **Challenges**: Communications down, road closures, multiple incidents

**Wildland Fire**
- **Variables**: Terrain, fuel load, weather patterns
- **Strategy Elements**: Suppression tactics, evacuation procedures, structure protection

---

## 🎯 SCENARIO CUSTOMIZATION SYSTEM

### Difficulty Levels

#### Rookie Level
- **Focus**: Basic procedures, single-discipline scenarios
- **Support**: Step-by-step guidance, extended time limits
- **Examples**: Simple house fire, basic medical call

#### Experienced Level
- **Challenge**: Multi-faceted incidents, resource management
- **Realism**: Realistic time pressure, equipment limitations
- **Examples**: Working structure fire, multi-patient MVC

#### Expert Level
- **Complexity**: Multi-agency coordination, unusual circumstances
- **Stressors**: Equipment failures, communication problems
- **Examples**: High-rise fire, mass casualty incident

#### Master Level
- **Innovation**: Novel scenarios, leadership challenges
- **Adaptation**: Rapidly changing conditions, ethical dilemmas
- **Examples**: CBRN incident, natural disaster response

### Customization Parameters

```yaml
scenario_parameters:
  environmental:
    time_of_day: [dawn, morning, afternoon, evening, night]
    weather: [clear, rain, snow, wind, extreme_heat, extreme_cold]
    visibility: [clear, smoke, fog, darkness]
    temperature: [-20, 120] # Fahrenheit range
  
  geographic:
    setting: [urban, suburban, rural, wilderness, industrial]
    building_type: [residential, commercial, industrial, institutional]
    construction: [wood_frame, masonry, steel, concrete]
    occupancy_load: [light, moderate, heavy, maximum]
  
  operational:
    staffing_level: [minimum, normal, full, mutual_aid]
    equipment_status: [full_service, limited, degraded, failure]
    communication: [normal, interference, failure]
    water_supply: [adequate, limited, none]
  
  complexity:
    patient_count: [1, 2-5, 6-10, 10+]
    injury_severity: [minor, moderate, severe, critical]
    scene_hazards: [none, minimal, moderate, severe]
    public_interaction: [none, minimal, moderate, hostile]
```

---

## 🎭 CHARACTER & ROLE DEVELOPMENT

### Victim Personalities
**Cooperative Patient**
- Clear communication, follows instructions
- Provides accurate medical history
- Remains calm under stress

**Anxious Patient**
- Requires reassurance and explanation
- May hyperventilate or panic
- Needs calming techniques

**Combative Patient**
- Altered mental status from drugs/alcohol/injury
- Physical resistance to treatment
- Safety concerns for crew

**Pediatric Considerations**
- Age-appropriate communication
- Parent/guardian dynamics
- Comfort items and distraction techniques

### Bystander Behaviors
**Helpful Bystanders**
- Provide scene information
- Assist with crowd control
- Offer relevant expertise

**Interfering Bystanders**
- Crowd the scene
- Provide conflicting information
- Emotional outbursts

**Media Presence**
- Information requests
- Photography concerns
- Public relations considerations

---

## 📚 LEARNING OBJECTIVES MATRIX

### Skill Categories

#### Fire Suppression
- Size-up and initial assessment
- Hose line deployment and operation
- Ventilation techniques
- Search and rescue procedures
- Water supply operations
- Incident command principles

#### Emergency Medical Services
- Patient assessment (primary/secondary)
- Airway management
- Medication administration
- Cardiac monitoring and defibrillation
- Trauma management
- Patient transport decisions

#### Technical Rescue
- Rope rescue systems
- Confined space entry
- Vehicle extrication
- Structural collapse response
- Water rescue techniques
- High-angle operations

#### Hazardous Materials
- Material identification
- Personal protective equipment
- Decontamination procedures
- Containment strategies
- Environmental protection
- Multi-agency coordination

---

## 🔄 ADAPTIVE CONTENT SYSTEM

### Real-World Integration
**Current Events**: Scenarios based on recent emergency incidents
**Seasonal Factors**: Holiday-related calls, weather-driven emergencies
**Local Risks**: Community-specific hazards and challenges
**Trending Topics**: New techniques, equipment, procedures

### Performance-Based Adaptation
**Weakness Identification**: Focus on areas needing improvement
**Strength Reinforcement**: Advanced challenges in proficient areas
**Cross-Training**: Multi-disciplinary skill development
**Leadership Development**: Command and control scenarios

---

## 🎨 IMMERSIVE ELEMENTS

### Environmental Storytelling
**Visual Cues**: Scene indicators that tell the story
**Audio Design**: Realistic soundscapes and radio traffic
**Tactile Feedback**: Equipment weight, resistance, vibration
**Olfactory Simulation**: Smoke, chemical odors (VR capability)

### Emotional Engagement
**Stakes**: Consequences for patients, community, crew
**Time Pressure**: Realistic urgency without panic
**Success Stories**: Positive outcomes from good decisions
**Learning Moments**: Constructive failure analysis

---

This comprehensive scenario library provides the foundation for creating thousands of unique, realistic training experiences. The adaptive nature ensures that each user receives personalized challenges that match their skill level and learning goals while maintaining the authenticity that makes training effective.
