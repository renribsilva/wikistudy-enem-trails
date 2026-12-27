import { z } from "zod";
export declare const LearningMaterialTypeSchema: z.ZodEnum<{
    audio: "audio";
    document: "document";
    image: "image";
    link: "link";
    text: "text";
    video: "video";
}>;
export declare const LearningMaterialSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    type: z.ZodEnum<{
        audio: "audio";
        document: "document";
        image: "image";
        link: "link";
        text: "text";
        video: "video";
    }>;
    description: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
    source: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const LearningQuestionTypeSchema: z.ZodEnum<{
    multiple_choice: "multiple_choice";
    open: "open";
    single_choice: "single_choice";
    true_false: "true_false";
}>;
export declare const LearningQuestionOptionSchema: z.ZodObject<{
    id: z.ZodString;
    text: z.ZodString;
}, z.core.$strip>;
export declare const LearningQuestionSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodEnum<{
        multiple_choice: "multiple_choice";
        open: "open";
        single_choice: "single_choice";
        true_false: "true_false";
    }>;
    statement: z.ZodString;
    context: z.ZodOptional<z.ZodString>;
    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        text: z.ZodString;
    }, z.core.$strip>>>;
    correctAnswers: z.ZodOptional<z.ZodArray<z.ZodString>>;
    expectedAnswer: z.ZodOptional<z.ZodString>;
    explanation: z.ZodOptional<z.ZodString>;
    skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const LearningEvaluationCriterionSchema: z.ZodObject<{
    id: z.ZodString;
    description: z.ZodString;
    indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const LearningEvaluationSchema: z.ZodObject<{
    criteria: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        description: z.ZodString;
        indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
    expectedEvidence: z.ZodOptional<z.ZodArray<z.ZodString>>;
    passingScore: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const LearningActivityTypeSchema: z.ZodEnum<{
    assessment: "assessment";
    exercise: "exercise";
    lesson: "lesson";
    practice: "practice";
    question: "question";
}>;
export declare const LearningActivitySchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    type: z.ZodEnum<{
        assessment: "assessment";
        exercise: "exercise";
        lesson: "lesson";
        practice: "practice";
        question: "question";
    }>;
    content: z.ZodOptional<z.ZodString>;
    instructions: z.ZodOptional<z.ZodArray<z.ZodString>>;
    materials: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        type: z.ZodEnum<{
            audio: "audio";
            document: "document";
            image: "image";
            link: "link";
            text: "text";
            video: "video";
        }>;
        description: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        source: z.ZodOptional<z.ZodString>;
        alt: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    questions: z.ZodOptional<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        type: z.ZodEnum<{
            multiple_choice: "multiple_choice";
            open: "open";
            single_choice: "single_choice";
            true_false: "true_false";
        }>;
        statement: z.ZodString;
        context: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            text: z.ZodString;
        }, z.core.$strip>>>;
        correctAnswers: z.ZodOptional<z.ZodArray<z.ZodString>>;
        expectedAnswer: z.ZodOptional<z.ZodString>;
        explanation: z.ZodOptional<z.ZodString>;
        skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>>;
    evaluation: z.ZodOptional<z.ZodObject<{
        criteria: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            description: z.ZodString;
            indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
        expectedEvidence: z.ZodOptional<z.ZodArray<z.ZodString>>;
        passingScore: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const LearningUnitSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    content: z.ZodString;
    objectives: z.ZodArray<z.ZodString>;
    activities: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
        type: z.ZodEnum<{
            assessment: "assessment";
            exercise: "exercise";
            lesson: "lesson";
            practice: "practice";
            question: "question";
        }>;
        content: z.ZodOptional<z.ZodString>;
        instructions: z.ZodOptional<z.ZodArray<z.ZodString>>;
        materials: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            type: z.ZodEnum<{
                audio: "audio";
                document: "document";
                image: "image";
                link: "link";
                text: "text";
                video: "video";
            }>;
            description: z.ZodOptional<z.ZodString>;
            content: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            source: z.ZodOptional<z.ZodString>;
            alt: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
        questions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            type: z.ZodEnum<{
                multiple_choice: "multiple_choice";
                open: "open";
                single_choice: "single_choice";
                true_false: "true_false";
            }>;
            statement: z.ZodString;
            context: z.ZodOptional<z.ZodString>;
            options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                text: z.ZodString;
            }, z.core.$strip>>>;
            correctAnswers: z.ZodOptional<z.ZodArray<z.ZodString>>;
            expectedAnswer: z.ZodOptional<z.ZodString>;
            explanation: z.ZodOptional<z.ZodString>;
            skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>>;
        evaluation: z.ZodOptional<z.ZodObject<{
            criteria: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                description: z.ZodString;
                indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>;
            expectedEvidence: z.ZodOptional<z.ZodArray<z.ZodString>>;
            passingScore: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const LearningModuleSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    objectives: z.ZodArray<z.ZodString>;
    skills: z.ZodArray<z.ZodString>;
    units: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
        content: z.ZodString;
        objectives: z.ZodArray<z.ZodString>;
        activities: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            description: z.ZodString;
            type: z.ZodEnum<{
                assessment: "assessment";
                exercise: "exercise";
                lesson: "lesson";
                practice: "practice";
                question: "question";
            }>;
            content: z.ZodOptional<z.ZodString>;
            instructions: z.ZodOptional<z.ZodArray<z.ZodString>>;
            materials: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                type: z.ZodEnum<{
                    audio: "audio";
                    document: "document";
                    image: "image";
                    link: "link";
                    text: "text";
                    video: "video";
                }>;
                description: z.ZodOptional<z.ZodString>;
                content: z.ZodOptional<z.ZodString>;
                url: z.ZodOptional<z.ZodString>;
                source: z.ZodOptional<z.ZodString>;
                alt: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>>;
            questions: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                type: z.ZodEnum<{
                    multiple_choice: "multiple_choice";
                    open: "open";
                    single_choice: "single_choice";
                    true_false: "true_false";
                }>;
                statement: z.ZodString;
                context: z.ZodOptional<z.ZodString>;
                options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    text: z.ZodString;
                }, z.core.$strip>>>;
                correctAnswers: z.ZodOptional<z.ZodArray<z.ZodString>>;
                expectedAnswer: z.ZodOptional<z.ZodString>;
                explanation: z.ZodOptional<z.ZodString>;
                skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>>;
            evaluation: z.ZodOptional<z.ZodObject<{
                criteria: z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    description: z.ZodString;
                    indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
                }, z.core.$strip>>;
                expectedEvidence: z.ZodOptional<z.ZodArray<z.ZodString>>;
                passingScore: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const LearningTrailSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    area: z.ZodEnum<{
        CH: "CH";
        CN: "CN";
        LC: "LC";
        MT: "MT";
    }>;
    objectives: z.ZodArray<z.ZodString>;
    competencies: z.ZodArray<z.ZodNumber>;
    skills: z.ZodArray<z.ZodString>;
    modules: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        description: z.ZodString;
        objectives: z.ZodArray<z.ZodString>;
        skills: z.ZodArray<z.ZodString>;
        units: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            description: z.ZodString;
            content: z.ZodString;
            objectives: z.ZodArray<z.ZodString>;
            activities: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                description: z.ZodString;
                type: z.ZodEnum<{
                    assessment: "assessment";
                    exercise: "exercise";
                    lesson: "lesson";
                    practice: "practice";
                    question: "question";
                }>;
                content: z.ZodOptional<z.ZodString>;
                instructions: z.ZodOptional<z.ZodArray<z.ZodString>>;
                materials: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    title: z.ZodString;
                    type: z.ZodEnum<{
                        audio: "audio";
                        document: "document";
                        image: "image";
                        link: "link";
                        text: "text";
                        video: "video";
                    }>;
                    description: z.ZodOptional<z.ZodString>;
                    content: z.ZodOptional<z.ZodString>;
                    url: z.ZodOptional<z.ZodString>;
                    source: z.ZodOptional<z.ZodString>;
                    alt: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>>;
                questions: z.ZodOptional<z.ZodArray<z.ZodObject<{
                    id: z.ZodString;
                    type: z.ZodEnum<{
                        multiple_choice: "multiple_choice";
                        open: "open";
                        single_choice: "single_choice";
                        true_false: "true_false";
                    }>;
                    statement: z.ZodString;
                    context: z.ZodOptional<z.ZodString>;
                    options: z.ZodOptional<z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        text: z.ZodString;
                    }, z.core.$strip>>>;
                    correctAnswers: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    expectedAnswer: z.ZodOptional<z.ZodString>;
                    explanation: z.ZodOptional<z.ZodString>;
                    skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
                }, z.core.$strip>>>;
                evaluation: z.ZodOptional<z.ZodObject<{
                    criteria: z.ZodArray<z.ZodObject<{
                        id: z.ZodString;
                        description: z.ZodString;
                        indicators: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    }, z.core.$strip>>;
                    expectedEvidence: z.ZodOptional<z.ZodArray<z.ZodString>>;
                    passingScore: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>>;
                skills: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type LearningMaterialType = z.infer<typeof LearningMaterialTypeSchema>;
export type LearningMaterial = z.infer<typeof LearningMaterialSchema>;
export type LearningQuestionType = z.infer<typeof LearningQuestionTypeSchema>;
export type LearningQuestionOption = z.infer<typeof LearningQuestionOptionSchema>;
export type LearningQuestion = z.infer<typeof LearningQuestionSchema>;
export type LearningEvaluationCriterion = z.infer<typeof LearningEvaluationCriterionSchema>;
export type LearningEvaluation = z.infer<typeof LearningEvaluationSchema>;
export type LearningActivityType = z.infer<typeof LearningActivityTypeSchema>;
export type LearningActivity = z.infer<typeof LearningActivitySchema>;
export type LearningUnit = z.infer<typeof LearningUnitSchema>;
export type LearningModule = z.infer<typeof LearningModuleSchema>;
export type LearningTrail = z.infer<typeof LearningTrailSchema>;
//# sourceMappingURL=index.d.ts.map