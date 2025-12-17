import mongoose, { Schema, Document, Types } from "mongoose";
import Note from "./Note";

//el estado de cada tarea
//5 estados diferentes:
const taskStatus = {
  PENDING: "pending", //tarea pendiente
  ON_HOLD: "onHold", //tarea creada
  IN_PROGRESS: "inProgress", //cuando alguien está trabajando con la tarea
  UNDER_REVIEW: "underReview", //revisando la tarea
  COMPLETED: "completed", //tarea completada
} as const; //const los valores no se pueden modificar

export type TaskStatus = (typeof taskStatus)[keyof typeof taskStatus];

//parte de typescript
export interface ITask extends Document {
  name: string;
  description: string;
  project: Types.ObjectId;
  status: TaskStatus;
  completedBy: {
    user: Types.ObjectId;
    status: TaskStatus;
  }[];
  notes: Types.ObjectId[];
}

//parte de mongoose
export const TaskSchema: Schema = new Schema(
  {
    name: {
      type: String,
      trim: true,
      required: true,
    },
    description: {
      type: String,
      trim: true,
      required: true,
    },
    project: {
      type: Types.ObjectId,
      ref: "Project",
    },
    status: {
      type: String,
      enum: Object.values(taskStatus),
      default: taskStatus.PENDING,
    },
    completedBy: [
      {
        user: {
          type: Types.ObjectId,
          ref: "User",
          default: null,
        },
        status: {
          type: String,
          enum: Object.values(taskStatus),
          default: taskStatus.PENDING,
        },
      },
    ],
    notes: [
      {
        type: Types.ObjectId,
        ref: "Note",
      },
    ],
  },
  { timestamps: true }
);

//Middleware
TaskSchema.pre("deleteOne", { document: true }, async function () {
  const taskId = this._id;
  if (!taskId) return;
  await Note.deleteMany({ task: taskId });
});

//para conectar ambos
const Task = mongoose.model<ITask>("Task", TaskSchema);
export default Task;
