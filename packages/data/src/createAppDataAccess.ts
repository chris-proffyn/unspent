import { createAdminOperations } from "./admin";
import { createAuthOperations } from "./auth";
import { createCatalogueOperations } from "./catalogue";
import { createCatalogueSearchOperations } from "./catalogueSearch";
import { readCatalogueSourcePublicConfig } from "./catalogueSourceConfig";
import { createCatalogueSourceOperations } from "./catalogueSources";
import { createDashboardOperations } from "./dashboard";
import { createPotOperations } from "./pots";
import { createPublishedCatalogueOperations } from "./publishedCatalogue";
import { createQuestionnaireOperations } from "./questionnaire";
import { createRecordingOperations } from "./recording";
import { createRecurrenceOperations } from "./recurrence";
import { createWorkspaceOperations } from "./workspace";
import {
  createSupabaseClient,
  type CreateSupabaseClientOptions,
} from "./createSupabaseClient";
import {
  readSupabasePublicConfig,
  type EnvMap,
} from "./supabaseConfig";

export function createAppDataAccess(
  env: EnvMap,
  options: CreateSupabaseClientOptions = {},
) {
  const client = createSupabaseClient(readSupabasePublicConfig(env), options);

  return {
    auth: createAuthOperations(client),
    admin: createAdminOperations(client),
    workspace: createWorkspaceOperations(client),
    catalogue: createCatalogueOperations(client),
    publishedCatalogue: createPublishedCatalogueOperations(client),
    catalogueSearch: createCatalogueSearchOperations(client),
    recording: createRecordingOperations(client),
    pots: createPotOperations(client),
    dashboard: createDashboardOperations(client),
    recurrence: createRecurrenceOperations(client),
    questionnaire: createQuestionnaireOperations(client),
    catalogueSources: createCatalogueSourceOperations(
      readCatalogueSourcePublicConfig(env),
    ),
  };
}
