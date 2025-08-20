import { NextResponse } from 'next/server';
import swaggerJsdoc from 'swagger-jsdoc';

// Deutsch/English: Swagger/OpenAPI API-Dokumentation
// English: Swagger/OpenAPI API documentation

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'ISO-Check API',
      version: '0.2.0',
      description: 'API für die Wissens-Check-App mit ISO 27001 Compliance',
      contact: { name: 'ISO-Check Team', email: 'support@iso-check.com' },
      license: { name: 'MIT', url: 'https://opensource.org/licenses/MIT' },
    },
    servers: [
      { url: process.env.NEXTAUTH_URL || 'http://localhost:3000', description: 'Entwicklungsserver' },
    ],
    tags: [
      { name: 'auth', description: 'Authentication endpoints' },
      { name: 'quiz', description: 'Quiz retrieval and submission' },
      { name: 'dashboard', description: 'Aggregated metrics for managers/auditors' },
      { name: 'webhook', description: 'Secure webhook ingestion' },
      { name: 'admin', description: 'Administration endpoints' },
      { name: 'saml', description: 'SAML configuration and sync' },
    ],
    security: [ { OAuth2: [] }, { BasicAuth: [] } ],
    components: {
      securitySchemes: {
        OAuth2: {
          type: 'oauth2',
          flows: {
            authorizationCode: {
              authorizationUrl: 'https://login.microsoftonline.com/{tenant}/oauth2/v2.0/authorize',
              tokenUrl: 'https://login.microsoftonline.com/{tenant}/oauth2/v2.0/token',
              scopes: {},
            },
          },
        },
        BasicAuth: { type: 'http', scheme: 'basic' },
      },
      schemas: {
        ApiError: {
          type: 'object',
          properties: { success: { type: 'boolean', enum: [false] }, error: { type: 'string' }, details: { type: 'string', nullable: true }, meta: { type: 'object', nullable: true } },
        },
        ApiSuccess: {
          type: 'object',
          properties: { success: { type: 'boolean', enum: [true] }, data: { type: 'object', nullable: true }, meta: { type: 'object', nullable: true } },
        },
        AdminQuestion: {
          type: 'object',
          required: ['question','options','type','correct'],
          properties: {
            question: { type: 'string', example: 'Was ist ISO 27001?' },
            options: { type: 'array', items: { type: 'string' }, example: ['Informationssicherheit','Qualitätsmanagement'] },
            type: { type: 'string', enum: ['single','multiple'], example: 'single' },
            correct: { type: 'array', items: { type: 'integer' }, example: [0] },
            explanation: { type: 'string', nullable: true, example: 'ISO 27001 ist ein Standard für ISMS.' },
          },
        },
        AdminQuestionsRequest: {
          type: 'object',
          required: ['mode','questions'],
          properties: {
            mode: { type: 'string', enum: ['append','replace'], example: 'append' },
            title: { type: 'string', nullable: true },
            description: { type: 'string', nullable: true },
            questions: { type: 'array', items: { $ref: '#/components/schemas/AdminQuestion' } },
          },
          example: {
            mode: 'append',
            questions: [
              {
                question: 'Was ist ISO 27001?',
                options: ['Informationssicherheit','Qualitätsmanagement'],
                type: 'single',
                correct: [0],
                explanation: 'ISO 27001 ist ein Standard für ISMS.'
              }
            ]
          }
        },
        AdminQuestionsResponse: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            hash: { type: 'string', example: 'a1b2c3...' },
            count: { type: 'integer', example: 42 },
          },
        },
        QuizSubmitRequest: {
          type: 'object',
          required: ['fragenkatalogId', 'antworten', 'punkte'],
          properties: {
            fragenkatalogId: { type: 'integer', minimum: 1 },
            antworten: { type: 'array', items: {} },
            punkte: { type: 'integer', minimum: 0 },
          },
        },
        QuizResponse: {
          type: 'object',
          properties: {
            id: { type: 'integer' }, title: { type: 'string' }, description: { type: 'string' }, fragen: { type: 'object' },
            maxPunkte: { type: 'integer' }, totalAvailable: { type: 'integer' }, dailySelection: { type: 'boolean' }, date: { type: 'string', format: 'date-time' },
          },
        },
        DashboardResponse: {
          type: 'object',
          properties: {
            participants: { type: 'integer' }, avgScore: { type: 'number' }, participantStats: { type: 'array', items: {} }, questionStats: { type: 'array', items: {} },
            timeDistribution: { type: 'array', items: {} }, catalogStats: { type: 'object' }, currentCatalog: { type: 'object' }, detailedAnswers: { type: 'array', items: {} },
            filters: { type: 'object' }, recentResults: { type: 'array', items: {} },
          },
        },
      },
    },
    paths: {
      '/api/auth/[...nextauth]': {
        post: { tags: ['auth'], summary: 'NextAuth handler', responses: { '200': { description: 'OK' } } },
      },
      '/api/admin/saml/config': {
        get: {
          tags: ['saml'], summary: 'Get SAML configuration',
          responses: { '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } } },
        },
        post: {
          tags: ['saml'], summary: 'Update SAML configuration',
          requestBody: { required: true, content: { 'application/json': { schema: { type: 'object' } } } },
          responses: { '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } }, '401': { description: 'Unauthorized' } },
        },
      },
      '/api/admin/saml/sync': {
        post: { tags: ['saml'], summary: 'Trigger SAML group sync (stub)', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
      },
      '/api/quiz': {
        get: {
          tags: ['quiz'], summary: 'Get current questionnaire',
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { allOf: [ { $ref: '#/components/schemas/ApiSuccess' }, { type: 'object', properties: { data: { $ref: '#/components/schemas/QuizResponse' } } } ] } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '404': { description: 'Not Found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/quiz/submit': {
        post: {
          tags: ['quiz'], summary: 'Submit quiz results',
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/QuizSubmitRequest' } } } },
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } },
            '400': { description: 'Bad Request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/dashboard': {
        get: {
          tags: ['dashboard'], summary: 'Get aggregated metrics',
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { allOf: [ { $ref: '#/components/schemas/ApiSuccess' }, { type: 'object', properties: { data: { $ref: '#/components/schemas/DashboardResponse' } } } ] } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '403': { description: 'Forbidden', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/webhook': {
        post: {
          tags: ['webhook'], summary: 'Ingest new questionnaire via webhook (HMAC)',
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } },
            '400': { description: 'Bad Request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '409': { description: 'Replay Detected', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/admin/questions': {
        post: {
          tags: ['admin'], summary: 'Create/Update question catalog (append/replace)',
          security: [ { OAuth2: [] }, { BasicAuth: [] } ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/AdminQuestionsRequest' },
                examples: {
                  appendSingle: {
                    summary: 'Append eine Frage',
                    value: {
                      mode: 'append',
                      questions: [
                        {
                          question: 'Passwort-Policy: Wie viele Zeichen mindestens?',
                          options: ['8','12','16'],
                          type: 'single',
                          correct: [1],
                          explanation: 'Mindestens 12 Zeichen.'
                        }
                      ]
                    }
                  },
                  replaceAll: {
                    summary: 'Katalog ersetzen',
                    value: {
                      mode: 'replace',
                      questions: [
                        { question: 'A?', options: ['X','Y'], type: 'single', correct: [0] },
                        { question: 'B?', options: ['1','2','3'], type: 'multiple', correct: [0,2] }
                      ]
                    }
                  }
                }
              }
            }
          },
          responses: {
            '200': {
              description: 'OK',
              content: {
                'application/json': {
                  schema: {
                    allOf: [
                      { $ref: '#/components/schemas/ApiSuccess' },
                      { type: 'object', properties: { data: { $ref: '#/components/schemas/AdminQuestionsResponse' } } }
                    ]
                  }
                }
              }
            },
            '400': { description: 'Bad Request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '429': { description: 'Rate Limited', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/admin/questions/{index}': {
        put: {
          tags: ['admin'], summary: 'Update a single question by index in the global catalog',
          parameters: [
            { name: 'index', in: 'path', required: true, schema: { type: 'integer' } },
          ],
          requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/AdminQuestion' } } } },
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } },
            '400': { description: 'Bad Request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '404': { description: 'Not Found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
        delete: {
          tags: ['admin'], summary: 'Delete a single question by index in the global catalog',
          parameters: [
            { name: 'index', in: 'path', required: true, schema: { type: 'integer' } },
          ],
          responses: {
            '200': { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiSuccess' } } } },
            '400': { description: 'Bad Request', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '401': { description: 'Unauthorized', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
            '404': { description: 'Not Found', content: { 'application/json': { schema: { $ref: '#/components/schemas/ApiError' } } } },
          },
        },
      },
      '/api/admin/users': {
        get: { tags: ['admin'], summary: 'List users', responses: { '200': { description: 'OK' } } },
        post: { tags: ['admin'], summary: 'Create user', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
        patch: { tags: ['admin'], summary: 'Update user (role/password)', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
        delete: { tags: ['admin'], summary: 'Delete user', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
      },
      '/api/admin/roles': {
        get: { tags: ['admin'], summary: 'List roles', responses: { '200': { description: 'OK' } } },
        post: { tags: ['admin'], summary: 'Create role', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
        delete: { tags: ['admin'], summary: 'Delete role', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
      },
      '/api/admin/groups': {
        get: { tags: ['admin'], summary: 'List groups', responses: { '200': { description: 'OK' } } },
        post: { tags: ['admin'], summary: 'Create group', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
        delete: { tags: ['admin'], summary: 'Delete group', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
      },
      '/api/admin/groups/{groupId}/members': {
        post: { tags: ['admin'], summary: 'Add member to group', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
        delete: { tags: ['admin'], summary: 'Remove member from group', responses: { '200': { description: 'OK' }, '401': { description: 'Unauthorized' } } },
      },
    },
  },
  apis: [],
};

const specs = swaggerJsdoc(options);

export async function GET() {
  return NextResponse.json(specs);
}

