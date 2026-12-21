export interface Task {
  id: number;
  title: string;
  done: boolean;
  due?: string;
  tags?: string[];
  createdAt: string;
}

export interface Config {
  storage: { path: string };
  dateFormat: "iso" | "short";
  showDone: boolean;
}
