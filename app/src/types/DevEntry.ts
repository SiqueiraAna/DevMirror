export type Humor =
  | "produtiva"
  | "travada"
  | "criativa"
  | "cansada";

export type DevEntry = {
  id: string;
  date: string;
  tecnologias: string[];
  dificuldade: number;
  foco: number;
  horasEstudadas: number;
  aprendizado: string;
  humor: Humor;
};