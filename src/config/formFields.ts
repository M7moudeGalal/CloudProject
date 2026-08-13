export type FieldType = 'number' | 'select' | 'range';

export interface FieldOption {
  value: string | number;
  label: string;
}

export interface FormField {
  name: string;
  label: string;
  type: FieldType;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  options?: FieldOption[];
  placeholder?: string;
  required?: boolean;
  helper?: string;
  cancerRiskPurpose: string; // Purpose of this input regarding cancer risk for tooltip (!)
  defaultValue: string | number;
}

export interface FormSection {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // lucide icon name
  fields: FormField[];
}

export const formSections: FormSection[] = [
  {
    id: 'personal',
    title: 'Personal & Biometric Information',
    subtitle: 'Demographic and physical health measurements.',
    icon: 'UserRound',
    fields: [
      {
        name: 'age',
        label: 'Age',
        type: 'number',
        min: 18,
        max: 120,
        step: 1,
        unit: 'yrs',
        required: true,
        placeholder: 'e.g. 45',
        defaultValue: 45,
        helper: 'Patient age in years (18–120).',
        cancerRiskPurpose:
          'Cancer risk increases significantly with age due to cumulative cellular DNA damage, mutations, and longer exposure to environmental carcinogens.',
      },
      {
        name: 'sex',
        label: 'Sex',
        type: 'select',
        required: true,
        defaultValue: 'Female',
        options: [
          { value: 'Female', label: 'Female' },
          { value: 'Male', label: 'Male' },
        ],
        helper: 'Biological sex assigned at birth.',
        cancerRiskPurpose:
          'Biological sex influences cancer risk due to hormonal profiles, organ-specific vulnerabilities (e.g. breast, prostate), and genetic variations.',
      },
      {
        name: 'bmi',
        label: 'Body Mass Index (BMI)',
        type: 'range',
        min: 15,
        max: 45,
        step: 0.5,
        unit: 'kg/m²',
        required: true,
        defaultValue: 25.0,
        helper: 'Healthy: 18.5–24.9, Overweight: 25–29.9, Obese: 30+.',
        cancerRiskPurpose:
          'High BMI promotes chronic systemic inflammation, elevated circulating insulin/IGF-1, and increased estrogen levels, accelerating tumor growth.',
      },
      {
        name: 'family_history_cancer',
        label: 'Family History of Cancer',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'First-degree relative diagnosed with cancer.',
        cancerRiskPurpose:
          'Inherited genetic mutations (such as BRCA1/2 or TP53) passed down from relatives significantly elevate personal cancer susceptibility.',
      },
    ],
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle & Behavioral Factors',
    subtitle: 'Smoking, alcohol, physical activity, and diet metrics.',
    icon: 'HeartPulse',
    fields: [
      {
        name: 'smoking_status',
        label: 'Smoking Status',
        type: 'select',
        required: true,
        defaultValue: 'Never',
        options: [
          { value: 'Never', label: 'Never Smoked' },
          { value: 'Former', label: 'Former Smoker' },
          { value: 'Current', label: 'Current Smoker' },
        ],
        helper: 'Select current or past smoking habit.',
        cancerRiskPurpose:
          'Tobacco smoke contains over 70 potent chemical carcinogens that cause direct DNA strand breaks, mutations, and tissue damage.',
      },
      {
        name: 'smoking_pack_years',
        label: 'Smoking Pack Years',
        type: 'range',
        min: 0,
        max: 100,
        step: 0.5,
        unit: 'packs',
        required: true,
        defaultValue: 0,
        helper: '(Packs smoked per day) × (Years of smoking). Set to 0 for non-smokers.',
        cancerRiskPurpose:
          'Pack-years measure cumulative lifetime tobacco toxin dose. Higher pack-years directly correlate with exponentially higher DNA damage.',
      },
      {
        name: 'alcohol_units_per_week',
        label: 'Alcohol Consumption (Units / Week)',
        type: 'range',
        min: 0,
        max: 60,
        step: 0.5,
        unit: 'units',
        required: true,
        defaultValue: 3.0,
        helper: 'Standard units of alcohol per week (1 unit = 10ml pure alcohol).',
        cancerRiskPurpose:
          'Alcohol metabolizes into toxic acetaldehyde, which breaks DNA strands, impairs cellular repair, and acts as a solvent for carcinogens.',
      },
      {
        name: 'physical_activity_hours_per_week',
        label: 'Physical Activity (Hours / Week)',
        type: 'range',
        min: 0,
        max: 20,
        step: 0.5,
        unit: 'hrs/wk',
        required: true,
        defaultValue: 3.5,
        helper: 'Hours of moderate-to-vigorous exercise weekly.',
        cancerRiskPurpose:
          'Exercise lowers systemic inflammation, reduces insulin resistance, balances sex hormones, and enhances immune surveillance against pre-cancerous cells.',
      },
      {
        name: 'diet_quality_score',
        label: 'Diet Quality Score (0–10)',
        type: 'range',
        min: 0,
        max: 10,
        step: 0.5,
        unit: '/10',
        required: true,
        defaultValue: 5.0,
        helper: '0 = Poor diet (processed foods), 10 = Excellent diet (whole foods, vegetables).',
        cancerRiskPurpose:
          'High-quality diets rich in fiber and antioxidants neutralize reactive oxygen species (ROS) and maintain healthy gut mucosal barriers.',
      },
    ],
  },
  {
    id: 'medical',
    title: 'Medical & Clinical Conditions',
    subtitle: 'Diagnosed chronic conditions and immune factors.',
    icon: 'Activity',
    fields: [
      {
        name: 'diabetes',
        label: 'Diabetes Diagnosis',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'Diagnosed Type 1 or Type 2 Diabetes.',
        cancerRiskPurpose:
          'Chronic hyperglycemia and hyperinsulinemia provide metabolic fuels that favor cancer cell proliferation and suppress apoptosis.',
      },
      {
        name: 'chronic_inflammation',
        label: 'Chronic Inflammation',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'Chronic inflammatory disease (e.g. IBD, rheumatoid arthritis).',
        cancerRiskPurpose:
          'Persistent inflammatory cytokines (e.g., TNF-alpha, IL-6) stimulate cell turnover, reactive oxygen release, and DNA mutation rates.',
      },
      {
        name: 'immune_suppression',
        label: 'Immune Suppression',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'Immunosuppressive therapy, organ transplant, or immune deficiency.',
        cancerRiskPurpose:
          'Deficient immune surveillance prevents natural killer (NK) cells and T-lymphocytes from identifying and destroying early mutated tumor cells.',
      },
    ],
  },
  {
    id: 'environmental',
    title: 'Environmental & Occupational Risk Exposures',
    subtitle: 'Air pollution, industrial carcinogens, and radiation.',
    icon: 'Leaf',
    fields: [
      {
        name: 'air_pollution_exposure',
        label: 'Air Pollution Exposure Level (0–10)',
        type: 'range',
        min: 0,
        max: 10,
        step: 0.5,
        unit: '/10',
        required: true,
        defaultValue: 4.5,
        helper: '0 = Low pollution (rural), 10 = High pollution (dense industrial city).',
        cancerRiskPurpose:
          'Particulate matter (PM2.5) and airborne aromatic hydrocarbons induce pulmonary oxidative stress, systemic inflammation, and DNA lesions.',
      },
      {
        name: 'occupational_carcinogen_exposure',
        label: 'Occupational Carcinogen Exposure',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'Workplace exposure to asbestos, benzene, heavy metals, etc.',
        cancerRiskPurpose:
          'Workplace carcinogens (asbestos, benzene, formaldehyde, heavy metals) cause direct genetic toxicity and chronic organ inflammation.',
      },
      {
        name: 'radiation_exposure',
        label: 'Radiation Exposure',
        type: 'select',
        required: true,
        defaultValue: 0,
        options: [
          { value: 0, label: 'No' },
          { value: 1, label: 'Yes' },
        ],
        helper: 'Medical radiotherapy or high-dose industrial ionizing radiation.',
        cancerRiskPurpose:
          'Ionizing radiation creates double-stranded DNA breaks and genomic instability, initiating oncogenic mutations.',
      },
    ],
  },
];
