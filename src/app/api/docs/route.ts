import { NextRequest, NextResponse } from 'next/server';
import swaggerJsdoc from 'swagger-jsdoc';

// Deutsch/English: Swagger/OpenAPI API-Dokumentation
// English: Swagger/OpenAPI API documentation

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'ISO-Check API',
      version: '1.0.0',
      description: 'API für die Wissens-Check-App mit ISO 27001 Compliance',
      contact: {
        name: 'ISO-Check Team',
        email: 'support@iso-check.com',
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT',
      },
    },
    servers: [
      {
        url: process.env.NEXTAUTH_URL || 'http://localhost:3000',
        description: 'Entwicklungsserver',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        basicAuth: {
          type: 'http',
          scheme: 'basic',
        },
      },
      schemas: {
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'string',
              example: 'VALIDATION_ERROR',
            },
            message: {
              type: 'string',
              example: 'Ungültige Eingabedaten',
            },
          },
        },
        QuizQuestion: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1,
            },
            question: {
              type: 'string',
              example: 'Was ist der Zweck der ISO 27001?',
            },
            options: {
              type: 'array',
              items: {
                type: 'string',
              },
              example: [
                'Qualitätsmanagement',
                'Informationssicherheit',
                'Umweltmanagement',
                'Arbeitsschutz',
              ],
            },
            type: {
              type: 'string',
              enum: ['single', 'multiple'],
              example: 'single',
            },
            correct: {
              type: 'array',
              items: {
                type: 'integer',
              },
              example: [1],
            },
          },
        },
        QuizCatalog: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1,
            },
            title: {
              type: 'string',
              example: 'Fragenkatalog 1',
            },
            description: {
              type: 'string',
              example: 'Monatliche Fragen für August 2025',
            },
            fragen: {
              type: 'object',
              properties: {
                questions: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/QuizQuestion',
                  },
                },
              },
            },
            maxPunkte: {
              type: 'integer',
              example: 15,
            },
            totalAvailable: {
              type: 'integer',
              example: 25,
            },
            monthlySelection: {
              type: 'integer',
              example: 15,
            },
          },
        },
        QuizSubmission: {
          type: 'object',
          required: ['fragenkatalogId', 'antworten', 'punkte'],
          properties: {
            fragenkatalogId: {
              type: 'integer',
              example: 1,
            },
            antworten: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  questionId: {
                    type: 'integer',
                    example: 1,
                  },
                  selectedAnswers: {
                    type: 'array',
                    items: {
                      type: 'string',
                    },
                    example: ['1'],
                  },
                  isCorrect: {
                    type: 'boolean',
                    example: true,
                  },
                  correctAnswers: {
                    type: 'array',
                    items: {
                      type: 'string',
                    },
                    example: ['1'],
                  },
                },
              },
            },
            punkte: {
              type: 'integer',
              example: 12,
            },
          },
        },
        DashboardData: {
          type: 'object',
          properties: {
            participants: {
              type: 'integer',
              example: 25,
            },
            avgScore: {
              type: 'number',
              example: 78.5,
            },
            participantStats: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  userId: {
                    type: 'string',
                    example: 'testuser2',
                  },
                  avgScore: {
                    type: 'number',
                    example: 80.0,
                  },
                  attempts: {
                    type: 'integer',
                    example: 1,
                  },
                  lastAttempt: {
                    type: 'string',
                    format: 'date-time',
                    example: '2025-08-14T19:00:00Z',
                  },
                },
              },
            },
            questionStats: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  questionId: {
                    type: 'integer',
                    example: 1,
                  },
                  correctAnswers: {
                    type: 'integer',
                    example: 20,
                  },
                  totalAttempts: {
                    type: 'integer',
                    example: 25,
                  },
                  successRate: {
                    type: 'number',
                    example: 80.0,
                  },
                },
              },
            },
            timeDistribution: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  date: {
                    type: 'string',
                    format: 'date',
                    example: '2025-08-14',
                  },
                  participants: {
                    type: 'integer',
                    example: 5,
                  },
                  avgScore: {
                    type: 'number',
                    example: 82.0,
                  },
                },
              },
            },
            catalogStats: {
              type: 'object',
              properties: {
                totalCatalogs: {
                  type: 'integer',
                  example: 2,
                },
                activeCatalogs: {
                  type: 'integer',
                  example: 1,
                },
                totalQuestions: {
                  type: 'integer',
                  example: 75,
                },
                lastUpdated: {
                  type: 'string',
                  format: 'date-time',
                  example: '2025-08-14T19:00:00Z',
                },
              },
            },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
      {
        basicAuth: [],
      },
    ],
  },
  apis: [
    './src/app/api/**/*.ts',
    './src/app/api/**/*.js',
  ],
};

const specs = swaggerJsdoc(options);

export async function GET() {
  return NextResponse.json(specs);
}

