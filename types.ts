export interface FormData {
  name: string;
  email: string;
  cpf: string;
  team: string;
  scenes: string[]; // Now stores scene IDs
  termsAccepted: boolean;
}

export enum AppStep {
  REGISTRATION = 'REGISTRATION',
  CAMERA = 'CAMERA',
  RESULT = 'RESULT',
}

export interface Scene {
  id: string;
  title: string;
  description: string;
  imagePrompt: string;
}
