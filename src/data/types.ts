export interface OperationProgram {
  id: string;
  label: string;
  filename: string;
  code: string;
}

export interface LabQuestion {
  id: number;
  title: string;
  operations: OperationProgram[];
}
