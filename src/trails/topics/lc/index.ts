import type { LearningTopic } from "../../../schemas/index.js";
import { linguagensH1Topics } from "./h1.js";
import { linguagensH2Topics } from "./h2.js";
import { linguagensH3Topics } from "./h3.js";
import { linguagensH4Topics } from "./h4.js";
import { linguagensH5Topics } from "./h5.js";
import { linguagensH6Topics } from "./h6.js";
import { linguagensH7Topics } from "./h7.js";
import { linguagensH8Topics } from "./h8.js";
import { linguagensH9Topics } from "./h9.js";

export const linguagensTopics: Record<string, LearningTopic[]> = {
  ...linguagensH1Topics,
  ...linguagensH2Topics,
  ...linguagensH3Topics,
  ...linguagensH4Topics,
  ...linguagensH5Topics,
  ...linguagensH6Topics,
  ...linguagensH7Topics,
  ...linguagensH8Topics,
  ...linguagensH9Topics,
};
