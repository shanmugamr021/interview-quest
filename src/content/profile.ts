// Resume-derived profile. Skills and experience only: no phone, email, address, credential ids or employer and client names (this repo is public).
export const PROFILE = {
  name: 'Shan',
  title: 'Full Stack Developer & Azure Engineer · Lead II - Software Engineering',
  years: 12,
  focus: ['dotnet', 'react', 'azure', 'angular', 'sql', 'system-design'],
  skills: {
    Backend: ['C#', '.NET 8', 'ASP.NET Core Web API', 'EF Core', 'LINQ', 'Microservices'],
    Frontend: ['React (TypeScript)', 'Angular (v6–v16+)', 'AngularJS', 'SCSS', 'PrimeNG'],
    'Azure & DevOps': ['Function Apps', 'App Services', 'Storage Accounts', 'Azure DevOps YAML', 'ARM templates', 'Microsoft Foundry'],
    Data: ['SQL Server', 'Oracle', 'MongoDB', 'Query optimization'],
    'AI-assisted dev': ['GitHub Copilot', 'Claude', 'ChatGPT', 'Prompt engineering'],
  },
  certifications: ['AZ-900 Azure Fundamentals', 'AI-901 Azure AI Fundamentals', 'Next: AI-200'],
  stories: [
    {
      project: 'In-transit encryption & vulnerability remediation',
      prompts: [
        'Walk me through how you enforced encryption across every hop.',
        'How did you prioritise vulnerability findings across many applications?',
        'How did you use AI tools while keeping code secure and reviewed?',
      ],
      relatedTags: ['tls', 'security', 'ai-assisted-development'],
    },
    {
      project: 'Azure Function automation for aviation ground handling',
      prompts: [
        'Why Azure Functions over a Web API for these processes? Which hosting plan?',
        'How did you handle retries, poison messages and idempotency?',
        'Tell me about a critical production issue you resolved.',
      ],
      relatedTags: ['functions', 'idempotency', 'incidents'],
    },
    {
      project: 'Banking CRM modernisation with Angular and .NET Core + Oracle',
      prompts: [
        'How did you integrate the Angular app with upstream and downstream banking systems?',
        'How would you migrate that Angular 6/8 app to modern Angular today?',
        'How did you test it (Jasmine) and keep quality high?',
      ],
      relatedTags: ['migration', 'testing', 'interceptors'],
    },
    {
      project: 'Internal ticketing & workflow system',
      prompts: [
        'How did you design role-based workflows and email-triggered status changes?',
        'What would you change in the data access layer with EF Core today?',
      ],
      relatedTags: ['efcore', 'authorization'],
    },
  ],
}
