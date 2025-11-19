export enum SystemType {
  SKELETAL = 'Skeletal System',
  MUSCULAR = 'Muscular System',
  NERVOUS = 'Nervous System',
  CIRCULATORY = 'Circulatory System',
  RESPIRATORY = 'Respiratory System',
  DIGESTIVE = 'Digestive System',
  ENDOCRINE = 'Endocrine System',
  IMMUNE = 'Immune System',
}

export interface BodyPart {
  id: string;
  name: string;
  system: SystemType;
  complexity: 'Basic' | 'Intermediate' | 'Advanced';
}

// Data returned from Gemini
export interface AnatomyDetails {
  scientificName: string;
  description: string;
  primaryFunction: string;
  location: string;
  commonConditions: string[];
  interestingFact: string;
  relatedSystems: string[];
}

export const INITIAL_SYSTEMS: Record<SystemType, string[]> = {
  [SystemType.SKELETAL]: ['Skull', 'Spine', 'Ribcage', 'Femur', 'Humerus', 'Pelvis'],
  [SystemType.MUSCULAR]: ['Biceps', 'Triceps', 'Quadriceps', 'Pectorals', 'Deltoids', 'Hamstrings'],
  [SystemType.NERVOUS]: ['Brain', 'Spinal Cord', 'Sciatic Nerve', 'Optic Nerve', 'Cerebellum'],
  [SystemType.CIRCULATORY]: ['Heart', 'Aorta', 'Vena Cava', 'Pulmonary Artery', 'Carotid Artery'],
  [SystemType.RESPIRATORY]: ['Lungs', 'Trachea', 'Diaphragm', 'Bronchi', 'Larynx'],
  [SystemType.DIGESTIVE]: ['Stomach', 'Small Intestine', 'Large Intestine', 'Liver', 'Pancreas', 'Esophagus'],
  [SystemType.ENDOCRINE]: ['Thyroid', 'Pituitary Gland', 'Adrenal Glands', 'Pancreas (Endocrine)'],
  [SystemType.IMMUNE]: ['Spleen', 'Thymus', 'Lymph Nodes', 'Bone Marrow'],
};