export interface ITasks {
  id: string;
  title: string;
  dueDate: string;
  priority: string;
  status: boolean;
}

export type TaskAdd = Omit<ITasks, "id">;
