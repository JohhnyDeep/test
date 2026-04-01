import { ServiceCollection, ServiceProvider } from '@domaincrafters/di';
import { InMemorySessionService } from '@google/adk';

//import type { AgentFactory } from 'Hackathon.Assistant/Domain/Agents/AgentFactory.ts';
//import type { PromptFactory } from 'Hackathon.Assistant/Domain/Prompts/PromptFactory.ts';
//import { AdkAgentFactory } from 'Hackathon.Assistant/Infrastructure/AI/GoogleADK/AdkAgentFactory.ts';
//import { AdkMessageFactory } from 'Hackathon.Assistant/Infrastructure/AI/GoogleADK/AdkMessageFactory.ts';
//import { FilePromptFactory } from 'Hackathon.Assistant/Infrastructure/AI/GoogleADK/Prompts/FilePromptFactory.ts';
//import { McpToolsetFactory } from 'Hackathon.Assistant/Infrastructure/AI/GoogleADK/Tools/McpToolsetFactory.ts';
import { Config } from 'Hackathon.Assistant/Infrastructure/Shared/mod.ts';
import { Module } from 'Hackathon.Assistant/Main/Shared/mod.ts';

export class AI implements Module {
    add(serviceCollection: ServiceCollection, _config: Config): void {
        serviceCollection.addSingleton(
            InMemorySessionService.name,
            () => Promise.resolve(new InMemorySessionService()),
        );

    // Register all other AI-related services here, such as agent factories, prompt factories, and toolset factories.
    }

    use(_serviceProvider: ServiceProvider): Promise<void> {
        return Promise.resolve();
    }

    static create(): Module {
        return new AI();
    }
}
