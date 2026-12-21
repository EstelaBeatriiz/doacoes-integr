import { OpenAPIV3_1 } from 'openapi-types';

export const swaggerDocument: OpenAPIV3_1.Document = {
  openapi: '3.1.0',
  info: {
    title: 'PSI Doações • API REST',
    version: '1.0.0',
    description:
      'API REST modular desenvolvida para o gerenciamento de doadores, doações financeiras, doações de itens e mural de doadores (PSI Doações).',
    contact: {
      name: 'Suporte TecInfo • PSI Doações',
      email: 'contato@psidoacoes.com.br',
    },
  },
  servers: [
    {
      url: '/',
      description: 'Servidor atual',
    },
  ],
  // Padrão: todas as rotas exigem JWT; as públicas declaram security: []
  security: [{ BearerAuth: [] }],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description:
          'Insira o token JWT no formato: Bearer <TOKEN> (caso a rota exija autenticação)',
      },
    },
    schemas: {
      Doador: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          coreUsuarioId: { type: 'string', example: 'core-user-001' },
          nome: { type: 'string', example: 'João da Silva' },
          email: { type: 'string', example: 'joao.silva@email.com' },
          telefone: { type: 'string', example: '(83) 98182-9881' },
          criadoEm: { type: 'string', format: 'date-time' },
          atualizadoEm: { type: 'string', format: 'date-time' },
        },
      },
      CriarDoadorDTO: {
        type: 'object',
        required: ['nome'],
        properties: {
          coreUsuarioId: { type: 'string', example: 'core-user-001' },
          nome: { type: 'string', example: 'João da Silva' },
          email: { type: 'string', example: 'joao.silva@email.com' },
          telefone: { type: 'string', example: '(83) 98182-9881' },
        },
      },
      AtualizarDoadorDTO: {
        type: 'object',
        properties: {
          coreUsuarioId: { type: 'string', example: 'core-user-001' },
          nome: { type: 'string', example: 'João da Silva Santos' },
          email: { type: 'string', example: 'joao.santos@email.com' },
          telefone: { type: 'string', example: '(83) 98182-9881' },
        },
      },
      DoacaoFinanceira: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          doadorId: { type: 'integer', example: 1 },
          valor: { type: 'number', format: 'decimal', example: 150.0 },
          formaPagamento: { type: 'string', example: 'PIX' },
          status: { type: 'string', example: 'PAGO' },
          descricao: { type: 'string', example: 'Apoio mensal para cestas básicas' },
          codigoPix: {
            type: 'string',
            example: '00020126580014BR.GOV.BCB.PIX0136exemplo-chave-pix',
          },
          qrCode: { type: 'string', example: 'data:image/png;base64,...' },
          pixExpiraEm: { type: 'string', format: 'date-time' },
          dataPagamento: { type: 'string', format: 'date-time' },
          criadoEm: { type: 'string', format: 'date-time' },
          atualizadoEm: { type: 'string', format: 'date-time' },
        },
      },
      CriarDoacaoFinanceiraDTO: {
        type: 'object',
        required: ['doadorId', 'valor', 'formaPagamento', 'status'],
        properties: {
          doadorId: { type: 'integer', example: 1 },
          valor: { type: 'number', example: 150.0 },
          formaPagamento: { type: 'string', example: 'PIX' },
          status: { type: 'string', example: 'PENDENTE' },
          descricao: { type: 'string', example: 'Doação para campanha solidária' },
          codigoPix: { type: 'string', example: '00020126580014BR.GOV.BCB.PIX...' },
          qrCode: { type: 'string', example: 'data:image/png;base64,...' },
          pixExpiraEm: { type: 'string', format: 'date-time' },
          dataPagamento: { type: 'string', format: 'date-time' },
        },
      },
      AtualizarDoacaoFinanceiraDTO: {
        type: 'object',
        properties: {
          valor: { type: 'number', example: 150.0 },
          formaPagamento: { type: 'string', example: 'PIX' },
          status: { type: 'string', example: 'PAGO' },
          descricao: { type: 'string', example: 'Pagamento confirmado' },
          dataPagamento: { type: 'string', format: 'date-time' },
        },
      },
      DoacaoItem: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          doadorId: { type: 'integer', example: 1 },
          descricao: { type: 'string', example: 'Cestas básicas completas' },
          quantidade: { type: 'integer', example: 5 },
          precisaTransporte: { type: 'boolean', example: true },
          endereco: {
            type: 'string',
            example: 'Rua das Trincheiras, 350 - Centro, João Pessoa/PB',
          },
          status: { type: 'string', example: 'PENDENTE' },
          dataRecebimento: { type: 'string', format: 'date-time' },
          criadoEm: { type: 'string', format: 'date-time' },
          atualizadoEm: { type: 'string', format: 'date-time' },
        },
      },
      CriarDoacaoItemDTO: {
        type: 'object',
        required: ['doadorId', 'descricao', 'quantidade', 'status'],
        properties: {
          doadorId: { type: 'integer', example: 1 },
          descricao: { type: 'string', example: 'Cestas básicas completas' },
          quantidade: { type: 'integer', example: 5 },
          precisaTransporte: { type: 'boolean', default: false, example: true },
          endereco: { type: 'string', example: 'Rua das Trincheiras, 350 - Centro, João Pessoa/PB' },
          status: { type: 'string', example: 'PENDENTE' },
          dataRecebimento: { type: 'string', format: 'date-time' },
        },
      },
      AtualizarDoacaoItemDTO: {
        type: 'object',
        properties: {
          descricao: { type: 'string', example: 'Cestas básicas completas' },
          quantidade: { type: 'integer', example: 5 },
          precisaTransporte: { type: 'boolean', example: false },
          endereco: { type: 'string', example: 'Entregue na sede' },
          status: { type: 'string', example: 'RECEBIDO' },
          dataRecebimento: { type: 'string', format: 'date-time' },
        },
      },
      MuralDoador: {
        type: 'object',
        properties: {
          id: { type: 'integer', example: 1 },
          doadorId: { type: 'integer', example: 1 },
          doacaoFinanceiraId: { type: 'integer', example: 1 },
          doacaoItemId: { type: 'integer', example: null },
          dataDoacao: { type: 'string', format: 'date-time' },
          visivel: { type: 'boolean', example: true },
          criadoEm: { type: 'string', format: 'date-time' },
        },
      },
      CriarMuralDoadorDTO: {
        type: 'object',
        required: ['doadorId'],
        properties: {
          doadorId: { type: 'integer', example: 1 },
          doacaoFinanceiraId: { type: 'integer', example: 1 },
          doacaoItemId: { type: 'integer', example: null },
          dataDoacao: { type: 'string', format: 'date-time' },
          visivel: { type: 'boolean', default: true, example: true },
        },
      },
      AtualizarMuralDoadorDTO: {
        type: 'object',
        properties: {
          doacaoFinanceiraId: { type: 'integer' },
          doacaoItemId: { type: 'integer' },
          dataDoacao: { type: 'string', format: 'date-time' },
          visivel: { type: 'boolean', example: false },
        },
      },
    },
  },
  paths: {
    '/api/publico/doacoes-financeiras': {
      post: {
        tags: ['Público'], security: [],
        summary: 'Registrar doação e gerar Pix (mural: recorrente e a partir de R$ 100, após confirmação)',
        requestBody: { required: true, content: { 'application/json': { schema: {
          type: 'object', required: ['valor', 'descricao'],
          properties: { valor: { type: 'number', example: 100 }, descricao: { type: 'string', example: 'Força!' }, nome: { type: 'string' }, email: { type: 'string' }, recorrente: { type: 'boolean' }, mostrarNoMural: { type: 'boolean' } },
        } } } },
        responses: { '201': { description: 'id, elegivelMural e pix (copiaECola, qrCode) ou null sem PIX_CHAVE' }, '400': { description: 'Valor ou descrição inválidos' } },
      },
    },
    '/api/publico/doacoes-itens': {
      post: {
        tags: ['Público'], security: [], summary: 'Registrar intenção de doação de itens',
        requestBody: { required: true, content: { 'application/json': { schema: {
          type: 'object', required: ['descricao', 'quantidade', 'responsavelEntrega', 'telefone', 'dataDisponibilidade', 'horarioDisponibilidade'],
          properties: { nome: { type: 'string' }, descricao: { type: 'string' }, quantidade: { type: 'integer' }, responsavelEntrega: { type: 'string' }, telefone: { type: 'string' }, dataDisponibilidade: { type: 'string', format: 'date' }, horarioDisponibilidade: { type: 'string' }, precisaTransporte: { type: 'boolean' }, endereco: { type: 'string' } },
        } } } },
        responses: { '201': { description: 'Registrada' }, '400': { description: 'Campos obrigatórios ausentes' } },
      },
    },
    '/api/publico/mural': {
      get: { tags: ['Público'], security: [], summary: 'Mural público', responses: { '200': { description: 'Lista de { id, nome, mensagem, valor }' } } },
    },
    '/api/voluntarios': {
      get: { tags: ['Voluntários'], summary: 'Listar voluntários (gestor)', responses: { '200': { description: 'Lista' }, '401': { description: 'Não autenticado' } } },
      post: { tags: ['Voluntários'], security: [], summary: 'Cadastrar voluntário', responses: { '201': { description: 'Criado' }, '400': { description: 'Nome e e-mail obrigatórios' } } },
    },
    '/api/health': {
      get: {
        security: [],
        tags: ['Status'],
        summary: 'Healthcheck da API',
        responses: {
          '200': { description: 'API online e operacional' },
        },
      },
    },
    // ==================== DOADORES ====================
    '/api/doadores': {
      get: {
        tags: ['Doadores'],
        summary: 'Listar doadores cadastrados',
        parameters: [
          {
            name: 'busca',
            in: 'query',
            schema: { type: 'string' },
            description: 'Termo para busca por nome, e-mail ou telefone',
          },
        ],
        responses: {
          '200': {
            description: 'Lista de doadores retornada com sucesso',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/Doador' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Doadores'],
        summary: 'Cadastrar novo doador',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CriarDoadorDTO' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Doador cadastrado com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Doador' },
              },
            },
          },
          '400': { description: 'Dados inválidos ou e-mail já cadastrado' },
        },
      },
    },
    '/api/doadores/{id}': {
      get: {
        tags: ['Doadores'],
        summary: 'Buscar detalhes de um doador por ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': {
            description: 'Dados do doador',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Doador' },
              },
            },
          },
          '404': { description: 'Doador não encontrado' },
        },
      },
      put: {
        tags: ['Doadores'],
        summary: 'Atualizar dados de um doador',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AtualizarDoadorDTO' },
            },
          },
        },
        responses: {
          '200': { description: 'Doador atualizado com sucesso' },
          '404': { description: 'Doador não encontrado' },
        },
      },
      delete: {
        tags: ['Doadores'],
        summary: 'Excluir um doador',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '204': { description: 'Doador excluído com sucesso' },
          '404': { description: 'Doador não encontrado' },
        },
      },
    },
    // ==================== DOAÇÕES FINANCEIRAS ====================
    '/api/doacoes-financeiras': {
      get: {
        tags: ['Doações Financeiras'],
        summary: 'Listar doações financeiras',
        parameters: [
          {
            name: 'busca',
            in: 'query',
            schema: { type: 'string' },
            description: 'Filtra por status, forma de pagamento ou descrição',
          },
        ],
        responses: {
          '200': {
            description: 'Lista de doações financeiras',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/DoacaoFinanceira' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Doações Financeiras'],
        summary: 'Registrar nova doação financeira',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CriarDoacaoFinanceiraDTO' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Doação financeira registrada com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DoacaoFinanceira' },
              },
            },
          },
          '400': { description: 'Doador inexistente ou valor inválido' },
        },
      },
    },
    '/api/doacoes-financeiras/{id}': {
      get: {
        tags: ['Doações Financeiras'],
        summary: 'Buscar doação financeira por ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Dados da doação financeira' },
          '404': { description: 'Doação financeira não encontrada' },
        },
      },
      put: {
        tags: ['Doações Financeiras'],
        summary: 'Atualizar uma doação financeira (ex: confirmar pagamento PIX)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AtualizarDoacaoFinanceiraDTO' },
            },
          },
        },
        responses: {
          '200': { description: 'Doação financeira atualizada' },
          '404': { description: 'Doação financeira não encontrada' },
        },
      },
      delete: {
        tags: ['Doações Financeiras'],
        summary: 'Excluir uma doação financeira',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '204': { description: 'Doação financeira excluída' },
          '404': { description: 'Doação financeira não encontrada' },
        },
      },
    },
    // ==================== DOAÇÕES DE ITENS ====================
    '/api/doacoes-itens': {
      get: {
        tags: ['Doações de Itens'],
        summary: 'Listar doações de itens materiais',
        parameters: [
          {
            name: 'busca',
            in: 'query',
            schema: { type: 'string' },
            description: 'Filtra por descrição, status ou endereço',
          },
        ],
        responses: {
          '200': {
            description: 'Lista de doações de itens',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/DoacaoItem' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Doações de Itens'],
        summary: 'Registrar nova doação de item',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CriarDoacaoItemDTO' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Doação de item registrada com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/DoacaoItem' },
              },
            },
          },
          '400': { description: 'Doador inexistente ou quantidade inválida' },
        },
      },
    },
    '/api/doacoes-itens/{id}': {
      get: {
        tags: ['Doações de Itens'],
        summary: 'Buscar doação de item por ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Dados da doação de item' },
          '404': { description: 'Doação de item não encontrada' },
        },
      },
      put: {
        tags: ['Doações de Itens'],
        summary: 'Atualizar doação de item (ex: marcar como RECEBIDO)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AtualizarDoacaoItemDTO' },
            },
          },
        },
        responses: {
          '200': { description: 'Doação de item atualizada' },
          '404': { description: 'Doação de item não encontrada' },
        },
      },
      delete: {
        tags: ['Doações de Itens'],
        summary: 'Excluir doação de item',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '204': { description: 'Doação de item excluída' },
          '404': { description: 'Doação de item não encontrada' },
        },
      },
    },
    // ==================== MURAL DE DOADORES ====================
    '/api/mural': {
      get: {
        tags: ['Mural de Doadores'],
        summary: 'Listar registros do mural de doadores',
        parameters: [
          {
            name: 'visivel',
            in: 'query',
            schema: { type: 'boolean' },
            description: 'Filtra registros visíveis (true) ou ocultos (false)',
          },
        ],
        responses: {
          '200': {
            description: 'Lista do mural de doadores',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: { $ref: '#/components/schemas/MuralDoador' },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Mural de Doadores'],
        summary: 'Publicar novo registro no mural de doadores',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CriarMuralDoadorDTO' },
            },
          },
        },
        responses: {
          '201': {
            description: 'Registro publicado no mural com sucesso',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/MuralDoador' },
              },
            },
          },
          '400': { description: 'Doador ou doação vinculada não encontrada' },
        },
      },
    },
    '/api/mural/{id}': {
      get: {
        tags: ['Mural de Doadores'],
        summary: 'Buscar registro do mural por ID',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '200': { description: 'Dados do registro no mural' },
          '404': { description: 'Registro não encontrado' },
        },
      },
      put: {
        tags: ['Mural de Doadores'],
        summary: 'Atualizar registro do mural (ex: alternar visibilidade)',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/AtualizarMuralDoadorDTO' },
            },
          },
        },
        responses: {
          '200': { description: 'Registro atualizado com sucesso' },
          '404': { description: 'Registro não encontrado' },
        },
      },
      delete: {
        tags: ['Mural de Doadores'],
        summary: 'Remover registro do mural',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          '204': { description: 'Registro removido com sucesso' },
          '404': { description: 'Registro não encontrado' },
        },
      },
    },

        // ==================== AUTENTICAÇÃO ADMINISTRATIVA ====================
    '/api/admin/login': {
      post: {
        security: [],
        tags: ['Administração'],
        summary: 'Realizar login do administrador',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'senha'],
                properties: {
                  email: {
                    type: 'string',
                    format: 'email',
                    example: 'admin@psidoacoes.com.br',
                  },
                  senha: {
                    type: 'string',
                    format: 'password',
                    example: 'SuaSenhaSegura123',
                  },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Login realizado com sucesso. Retorna o token JWT.' },
          '401': { description: 'E-mail ou senha inválidos' },
        },
      },
    },
    '/api/admin/me': {
      get: {
        tags: ['Administração'],
        summary: 'Consultar administrador autenticado',
        security: [{ BearerAuth: [] }],
        responses: {
          '200': { description: 'Dados do administrador autenticado' },
          '401': { description: 'Token ausente ou inválido' },
        },
      },
    },
  },
};