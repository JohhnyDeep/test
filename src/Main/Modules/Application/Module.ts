import { ServiceCollection, ServiceProvider } from '@domaincrafters/di';

import { Config } from 'Hackathon.Assistant/Infrastructure/Shared/mod.ts';

//import type { AgentFactory } from 'Hackathon.Assistant/Domain/Agents/AgentFactory.ts';
//import type { PromptFactory } from 'Hackathon.Assistant/Domain/Prompts/PromptFactory.ts';
import { Module } from 'Hackathon.Assistant/Main/Shared/mod.ts';

export class Application implements Module {
    add(_serviceCollection: ServiceCollection, _config: Config): void {
        console.log('Application module added');
        
        // Register the use case in the DI container as scoped.

    }

    async use(_serviceProvider: ServiceProvider): Promise<void> {
        // No-op
    }

    static create(): Module {
        return new Application();
    }
}
