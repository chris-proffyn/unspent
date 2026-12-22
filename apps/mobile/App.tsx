import { useEffect, useMemo, useRef, useState } from "react";
import {
  DataAccessConfigError,
  shouldShowQuestionnaire,
  type AuthSession,
  type DuePrompt,
  type Pot,
  type RecordedEvent,
} from "@unspent/data";
import { brandTokens } from "@unspent/ui";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { createMobileDataAccess } from "./src/auth/mobileDataAccess";
import { CatalogueItemScreen } from "./src/screens/CatalogueItemScreen";
import { DashboardScreen } from "./src/screens/DashboardScreen";
import { EncouragementScreen } from "./src/screens/EncouragementScreen";
import {
  CatalogueScreen,
  type CatalogueSelection,
} from "./src/screens/CatalogueScreen";
import { EventDetailScreen } from "./src/screens/EventDetailScreen";
import { EventHistoryScreen } from "./src/screens/EventHistoryScreen";
import { FavouritesScreen } from "./src/screens/FavouritesScreen";
import { PotDetailScreen } from "./src/screens/PotDetailScreen";
import { PotsScreen } from "./src/screens/PotsScreen";
import { QuestionnaireScreen } from "./src/screens/QuestionnaireScreen";
import { RecurrencePromptScreen } from "./src/screens/RecurrencePromptScreen";
import { RecurrenceScreen } from "./src/screens/RecurrenceScreen";
import { RecordEventScreen } from "./src/screens/RecordEventScreen";
import { ResetPasswordScreen } from "./src/screens/ResetPasswordScreen";
import { SettingsScreen } from "./src/screens/SettingsScreen";
import { SignedInHomeScreen } from "./src/screens/SignedInHomeScreen";
import { SignInScreen } from "./src/screens/SignInScreen";
import { SignUpScreen } from "./src/screens/SignUpScreen";
import { VerifyEmailScreen } from "./src/screens/VerifyEmailScreen";

type SignedOutRoute = "signIn" | "signUp" | "reset";

export default function App() {
  const [ready, setReady] = useState(false);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [route, setRoute] = useState<SignedOutRoute>("signIn");
  const [bootError, setBootError] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [catalogueView, setCatalogueView] = useState<
    | "home"
    | "catalogue"
    | "favourites"
    | "item"
    | "record"
    | "history"
    | "event"
    | "pots"
    | "pot"
    | "dashboard"
    | "recurrence"
    | "encouragement"
    | "questionnaire"
  >("home");
  const [questionnaireReady, setQuestionnaireReady] = useState(false);
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [questionnaireReview, setQuestionnaireReview] = useState(false);
  const [selectedItem, setSelectedItem] = useState<CatalogueSelection | null>(
    null,
  );
  const [selectedEvent, setSelectedEvent] = useState<RecordedEvent | null>(null);
  const [selectedPot, setSelectedPot] = useState<Pot | null>(null);
  const [duePrompt, setDuePrompt] = useState<DuePrompt | null>(null);
  const [promptsChecked, setPromptsChecked] = useState(false);
  const [editingEvent, setEditingEvent] = useState<RecordedEvent | null>(null);
  const [itemReturnView, setItemReturnView] = useState<
    "catalogue" | "favourites"
  >("catalogue");

  const dataAccess = useMemo(() => {
    try {
      return { ok: true as const, value: createMobileDataAccess() };
    } catch (caught) {
      const message =
        caught instanceof DataAccessConfigError
          ? caught.message
          : "Unable to start authentication. Check the app configuration and try again.";
      return { ok: false as const, message };
    }
  }, []);

  async function restoreSession() {
    if (!dataAccess.ok) {
      setBootError(dataAccess.message);
      setReady(true);
      return;
    }

    const result = await dataAccess.value.auth.getSession();
    if (!result.ok) {
      setBootError(result.message);
      setSession(null);
      setReady(true);
      return;
    }

    setSession(result.data);
    setPendingEmail(result.data?.user.email ?? null);
    setBootError(null);
    setReady(true);
  }

  useEffect(() => {
    void restoreSession();
  }, [dataAccess]);

  function handleQuestionnaireReady(needsQuestionnaire: boolean) {
    setShowQuestionnaire(needsQuestionnaire);
    setQuestionnaireReady(true);
  }

  async function signOut() {
    if (!dataAccess.ok) {
      setBootError(dataAccess.message);
      return;
    }

    const result = await dataAccess.value.auth.signOut();
    if (!result.ok) {
      setBootError(result.message);
      return;
    }

    setSession(null);
    setPendingEmail(null);
    setShowSettings(false);
    setCatalogueView("home");
    setSelectedItem(null);
    setSelectedEvent(null);
    setSelectedPot(null);
    setEditingEvent(null);
    setQuestionnaireReady(false);
    setShowQuestionnaire(false);
    setQuestionnaireReview(false);
    setDuePrompt(null);
    setPromptsChecked(false);
    setRoute("signIn");
  }

  let content = (
    <View style={styles.centered}>
      <Text style={styles.body}>Loading your session…</Text>
    </View>
  );

  if (ready && bootError && !session) {
    content = (
      <View style={styles.centered}>
        <Text style={styles.title}>Unable to start Unspent</Text>
        <Text style={styles.body}>{bootError}</Text>
      </View>
    );
  } else if (ready && session && !session.user.emailConfirmed) {
    content = (
      <VerifyEmailScreen
        email={session.user.email ?? pendingEmail}
        onRefresh={() => {
          void restoreSession();
        }}
        onSignOut={() => {
          void signOut();
        }}
      />
    );
  } else if (ready && !session && pendingEmail) {
    content = (
      <VerifyEmailScreen
        email={pendingEmail}
        onRefresh={() => {
          setPendingEmail(null);
          setRoute("signIn");
        }}
        onSignOut={() => {
          setPendingEmail(null);
          setRoute("signIn");
        }}
      />
    );
  } else if (ready && session?.user.emailConfirmed) {
    content = !questionnaireReady ? (
      <QuestionnaireGate
        userId={session.user.id}
        onReady={handleQuestionnaireReady}
      />
    ) : showQuestionnaire || catalogueView === "questionnaire" ? (
      <QuestionnaireScreen
        onFinished={() => {
          setShowQuestionnaire(false);
          setQuestionnaireReview(false);
          setCatalogueView("home");
        }}
        reviewMode={questionnaireReview}
        userId={session.user.id}
      />
    ) : !promptsChecked ? (
      <RecurrenceGate
        userId={session.user.id}
        onReady={(prompt) => {
          setDuePrompt(prompt);
          setPromptsChecked(true);
        }}
      />
    ) : duePrompt ? (
      <RecurrencePromptScreen
        onFinished={() => {
          setDuePrompt(null);
          setPromptsChecked(false);
        }}
        prompt={duePrompt}
        userId={session.user.id}
      />
    ) : showSettings ? (
      <SettingsScreen
        onBack={() => {
          setShowSettings(false);
        }}
        onDeleted={() => {
          setSession(null);
          setPendingEmail(null);
          setShowSettings(false);
          setCatalogueView("home");
          setQuestionnaireReady(false);
          setPromptsChecked(false);
          setDuePrompt(null);
          setSelectedItem(null);
          setSelectedEvent(null);
          setSelectedPot(null);
          setEditingEvent(null);
          setRoute("signIn");
        }}
      />
    ) : catalogueView === "record" && selectedItem ? (
      <RecordEventScreen
        existingEvent={editingEvent}
        item={selectedItem}
        onBack={() => {
          setCatalogueView(editingEvent ? "event" : "item");
        }}
        onSaved={() => {
          setEditingEvent(null);
          setCatalogueView("history");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "event" && selectedEvent ? (
      <EventDetailScreen
        event={selectedEvent}
        onBack={() => {
          setCatalogueView("history");
        }}
        onDeleted={() => {
          setSelectedEvent(null);
          setCatalogueView("history");
        }}
        onEdit={() => {
          setEditingEvent(selectedEvent);
          setSelectedItem({
            itemKey: selectedEvent.itemKey ?? `event:${selectedEvent.id}`,
            label: selectedEvent.displayName,
            categoryKey: selectedEvent.categoryKey ?? "custom",
            itemCode: selectedEvent.itemCode,
          });
          setCatalogueView("record");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "pot" && selectedPot ? (
      <PotDetailScreen
        onBack={() => {
          setCatalogueView("pots");
        }}
        onChanged={() => {
          setCatalogueView("pots");
        }}
        pot={selectedPot}
        userId={session.user.id}
      />
    ) : catalogueView === "encouragement" ? (
      <EncouragementScreen
        onBack={() => {
          setCatalogueView("home");
        }}
      />
    ) : catalogueView === "recurrence" ? (
      <RecurrenceScreen
        onBack={() => {
          setCatalogueView("home");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "dashboard" ? (
      <DashboardScreen
        onBack={() => {
          setCatalogueView("home");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "pots" ? (
      <PotsScreen
        onBack={() => {
          setCatalogueView("home");
        }}
        onOpenPot={(pot) => {
          setSelectedPot(pot);
          setCatalogueView("pot");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "history" ? (
      <EventHistoryScreen
        onBack={() => {
          setCatalogueView("home");
        }}
        onOpenEvent={(event) => {
          setSelectedEvent(event);
          setCatalogueView("event");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "item" && selectedItem ? (
      <CatalogueItemScreen
        item={selectedItem}
        onBack={() => {
          setCatalogueView(itemReturnView);
        }}
        onRecord={() => {
          setEditingEvent(null);
          setCatalogueView("record");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "favourites" ? (
      <FavouritesScreen
        onBack={() => {
          setCatalogueView("catalogue");
        }}
        onOpenItem={(item) => {
          setSelectedItem(item);
          setItemReturnView("favourites");
          setCatalogueView("item");
        }}
        userId={session.user.id}
      />
    ) : catalogueView === "catalogue" ? (
      <CatalogueScreen
        onBack={() => {
          setCatalogueView("home");
        }}
        onOpenFavourites={() => {
          setCatalogueView("favourites");
        }}
        onOpenItem={(item) => {
          setSelectedItem(item);
          setItemReturnView("catalogue");
          setCatalogueView("item");
        }}
        userId={session.user.id}
      />
    ) : (
      <SignedInHomeScreen
        email={session.user.email}
        userId={session.user.id}
        onOpenCatalogue={() => {
          setCatalogueView("catalogue");
        }}
        onOpenDashboard={() => {
          setCatalogueView("dashboard");
        }}
        onOpenHistory={() => {
          setCatalogueView("history");
        }}
        onOpenPots={() => {
          setCatalogueView("pots");
        }}
        onOpenRecurrence={() => {
          setCatalogueView("recurrence");
        }}
        onOpenEncouragement={() => {
          setCatalogueView("encouragement");
        }}
        onOpenQuestionnaire={() => {
          setQuestionnaireReview(true);
          setCatalogueView("questionnaire");
        }}
        onOpenSettings={() => {
          setShowSettings(true);
        }}
        onSignOut={() => {
          void signOut();
        }}
      />
    );
  } else if (ready && route === "signUp") {
    content = (
      <SignUpScreen
        onSignIn={() => {
          setRoute("signIn");
        }}
        onSignedUp={(nextSession, email) => {
          setPendingEmail(email);
          setSession(nextSession);
        }}
      />
    );
  } else if (ready && route === "reset") {
    content = (
      <ResetPasswordScreen
        onBackToSignIn={() => {
          setRoute("signIn");
        }}
      />
    );
  } else if (ready) {
    content = (
      <SignInScreen
        onCreateAccount={() => {
          setRoute("signUp");
        }}
        onResetPassword={() => {
          setRoute("reset");
        }}
        onSignedIn={(nextSession) => {
          setSession(nextSession);
          setPendingEmail(nextSession.user.email);
        }}
      />
    );
  }

  return (
    <>
      {content}
      <StatusBar style="dark" />
    </>
  );
}

function RecurrenceGate({
  userId,
  onReady,
}: {
  userId: string;
  onReady: (prompt: DuePrompt | null) => void;
}) {
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.recurrence.listDuePrompts(userId);
        if (cancelled) {
          return;
        }
        onReadyRef.current(result.ok ? (result.data[0] ?? null) : null);
      } catch {
        if (!cancelled) {
          onReadyRef.current(null);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <View style={styles.centered}>
      <Text style={styles.body}>Checking recurring opportunities…</Text>
    </View>
  );
}

function QuestionnaireGate({
  userId,
  onReady,
}: {
  userId: string;
  onReady: (needsQuestionnaire: boolean) => void;
}) {
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const dataAccess = createMobileDataAccess();
        const result = await dataAccess.questionnaire.loadQuestionnaire(userId);
        if (cancelled) {
          return;
        }
        onReadyRef.current(result.ok ? shouldShowQuestionnaire(result.data) : true);
      } catch {
        if (!cancelled) {
          onReadyRef.current(true);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return (
    <View style={styles.centered}>
      <Text style={styles.body}>Checking your questionnaire…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    backgroundColor: brandTokens.light,
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  title: {
    color: brandTokens.dark,
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 12,
  },
  body: {
    color: brandTokens.dark,
    fontSize: 16,
    lineHeight: 24,
  },
});
