"use client";

import type { QuestionnaireDefinition } from "@unspent/data";
import { useEffect, useState, type FormEvent } from "react";
import { createWebDataAccess } from "../../../lib/webDataAccess";

export default function AdminQuestionnairePage() {
  const [definition, setDefinition] = useState<QuestionnaireDefinition | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const dataAccess = createWebDataAccess();
      const session = await dataAccess.auth.getSession();
      if (!session.ok || !session.data) {
        return;
      }
      const result = await dataAccess.admin.loadQuestionnaireDefinition(
        session.data.user.id,
      );
      if (cancelled) {
        return;
      }
      if (!result.ok) {
        setError(result.message);
        return;
      }
      setDefinition(result.data);
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (!definition) {
      return;
    }
    const dataAccess = createWebDataAccess();
    const session = await dataAccess.auth.getSession();
    if (!session.ok || !session.data) {
      return;
    }
    const result = await dataAccess.admin.saveQuestionnaireDefinition(
      session.data.user.id,
      definition,
    );
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setError(null);
    setMessage("Questionnaire definition saved.");
    setDefinition(result.data);
  }

  if (!definition) {
    return (
      <section>
        <h1 className="text-2xl font-semibold">Questionnaire</h1>
        {error ? <p role="alert">{error}</p> : <p>Loading definition…</p>}
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold">Questionnaire</h1>
      <p className="mt-2 max-w-2xl leading-7">
        Maintain the welcome screen, helper text and option labels. Stored user
        answers are not shown here. Approved question and option keys stay the
        same.
      </p>
      {error ? (
        <p role="alert" className="mt-4">
          {error}
        </p>
      ) : null}
      {message ? <p className="mt-4">{message}</p> : null}
      <form className="mt-6 flex flex-col gap-4" onSubmit={(event) => void save(event)}>
        <TextField
          label="Welcome title"
          value={definition.welcomeTitle}
          onChange={(welcomeTitle) => setDefinition({ ...definition, welcomeTitle })}
        />
        <TextField
          label="Welcome text"
          value={definition.welcomeBody}
          onChange={(welcomeBody) => setDefinition({ ...definition, welcomeBody })}
        />
        <TextField
          label="Goals helper text"
          value={definition.goalsHelper}
          onChange={(goalsHelper) => setDefinition({ ...definition, goalsHelper })}
        />
        <TextField
          label="Habits helper text"
          value={definition.habitsHelper}
          onChange={(habitsHelper) => setDefinition({ ...definition, habitsHelper })}
        />
        <TextField
          label="Routine helper text"
          value={definition.routineHelper}
          onChange={(routineHelper) =>
            setDefinition({ ...definition, routineHelper })
          }
        />
        <TextField
          label="Subscriptions prompt"
          value={definition.subscriptionsPrompt}
          onChange={(subscriptionsPrompt) =>
            setDefinition({ ...definition, subscriptionsPrompt })
          }
        />
        <TextField
          label="Contexts helper text"
          value={definition.contextsHelper}
          onChange={(contextsHelper) =>
            setDefinition({ ...definition, contextsHelper })
          }
        />
        <TextField
          label="Weekly aim helper text"
          value={definition.weeklyAimHelper}
          onChange={(weeklyAimHelper) =>
            setDefinition({ ...definition, weeklyAimHelper })
          }
        />
        <OptionEditor
          title="Goal labels"
          options={definition.goals}
          onChange={(goals) => setDefinition({ ...definition, goals })}
        />
        <OptionEditor
          title="Habit labels"
          options={definition.habits}
          onChange={(habits) => setDefinition({ ...definition, habits })}
        />
        <OptionEditor
          title="Frequency labels"
          options={definition.frequencies}
          onChange={(frequencies) => setDefinition({ ...definition, frequencies })}
        />
        <OptionEditor
          title="Purchase saving labels"
          options={definition.changePreferences}
          onChange={(changePreferences) =>
            setDefinition({ ...definition, changePreferences })
          }
        />
        <OptionEditor
          title="Subscription saving labels"
          options={definition.subscriptionChangePreferences}
          onChange={(subscriptionChangePreferences) =>
            setDefinition({ ...definition, subscriptionChangePreferences })
          }
        />
        <OptionEditor
          title="Context labels"
          options={definition.contexts}
          onChange={(contexts) => setDefinition({ ...definition, contexts })}
        />
        <OptionEditor
          title="Weekly aim labels"
          options={definition.weeklyAimOptions}
          onChange={(weeklyAimOptions) =>
            setDefinition({
              ...definition,
              weeklyAimOptions: weeklyAimOptions.map((option, index) => ({
                ...definition.weeklyAimOptions[index],
                label: option.label,
              })),
            })
          }
        />
        <OptionEditor
          title="Reminder labels"
          options={definition.reminderPreferences}
          onChange={(reminderPreferences) =>
            setDefinition({ ...definition, reminderPreferences })
          }
        />
        <button type="submit" className="min-h-11 rounded border px-4">
          Save definition
        </button>
      </form>
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <input
        className="min-h-11 rounded border px-3"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function OptionEditor({
  title,
  options,
  onChange,
}: {
  title: string;
  options: { key: string; label: string }[];
  onChange: (options: { key: string; label: string }[]) => void;
}) {
  return (
    <fieldset className="rounded border bg-white p-4">
      <legend className="font-semibold">{title}</legend>
      <div className="mt-3 flex flex-col gap-3">
        {options.map((option, index) => (
          <label key={option.key} className="flex flex-col gap-1 text-sm font-medium">
            {option.key}
            <input
              className="min-h-11 rounded border px-3"
              value={option.label}
              onChange={(event) => {
                const next = [...options];
                next[index] = { ...option, label: event.target.value };
                onChange(next);
              }}
            />
          </label>
        ))}
      </div>
    </fieldset>
  );
}
