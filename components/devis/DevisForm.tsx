"use client";

import { useState } from "react";
import { MiniHeader } from "@/components/layout/MiniHeader";
import { StepSidebar } from "@/components/devis/StepSidebar";
import { ProgressBar } from "@/components/devis/ProgressBar";
import { StepEvent } from "@/components/devis/StepEvent";
import { StepFormule } from "@/components/devis/StepFormule";
import { StepDateTime } from "@/components/devis/StepDateTime";
import { StepLocation } from "@/components/devis/StepLocation";
import { StepDetails } from "@/components/devis/StepDetails";
import { StepContact } from "@/components/devis/StepContact";
import { StepSummary } from "@/components/devis/StepSummary";
import { FormNavigation } from "@/components/devis/FormNavigation";
import { DevisState, initialDevisState, isStepValid } from "@/lib/devis";

const TOTAL_STEPS = 7;

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function DevisForm() {
  const [state, setState] = useState<DevisState>(initialDevisState);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  function update<K extends keyof DevisState>(key: K, value: DevisState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  function goToStep(step: number) {
    setState((prev) => ({ ...prev, step }));
  }

  function next() {
    setState((prev) => ({ ...prev, step: Math.min(TOTAL_STEPS, prev.step + 1) }));
  }

  function prev() {
    setState((prev) => ({ ...prev, step: Math.max(1, prev.step - 1) }));
  }

  async function handleSubmit() {
    setSubmitStatus("loading");
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error("Échec de l'envoi");
      setSubmitStatus("success");
    } catch {
      setSubmitStatus("error");
    }
  }

  if (submitStatus === "success") {
    return (
      <div className="min-h-screen bg-cream text-brown-900">
        <MiniHeader />
        <div className="flex justify-center px-6 sm:px-10">
          <div className="flex w-full max-w-[1080px] flex-col items-center justify-center py-[120px] text-center">
            <h2 className="mb-3 font-display text-[34px] font-semibold">
              Merci, votre demande a bien été envoyée !
            </h2>
            <p className="max-w-[480px] text-[15px] text-brown-400">
              Nous revenons vers vous sous 48 h avec un devis personnalisé.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream text-brown-900">
      <MiniHeader />
      <div className="flex justify-center px-6 sm:px-10">
        <div className="grid w-full max-w-[1080px] grid-cols-1 md:grid-cols-[300px_1fr] md:[min-height:calc(100vh-79px)]">
          <StepSidebar step={state.step} state={state} onGoToStep={goToStep} />

          <section className="flex flex-col py-[54px] pb-[54px] md:pl-12">
            <ProgressBar step={state.step} />

            <div className="flex-1">
              {state.step === 1 && (
                <StepEvent
                  eventType={state.eventType}
                  onChange={(eventType) => update("eventType", eventType)}
                />
              )}
              {state.step === 2 && (
                <StepFormule
                  formule={state.formule}
                  onChange={(formule) => update("formule", formule)}
                />
              )}
              {state.step === 3 && (
                <StepDateTime
                  date={state.date}
                  guests={state.guests}
                  onDateChange={(date) => update("date", date)}
                  onGuestsChange={(guests) => update("guests", guests)}
                />
              )}
              {state.step === 4 && (
                <StepLocation
                  venue={state.venue}
                  city={state.city}
                  postalCode={state.postalCode}
                  onVenueChange={(venue) => update("venue", venue)}
                  onCityChange={(city) => update("city", city)}
                  onPostalCodeChange={(postalCode) =>
                    update("postalCode", postalCode)
                  }
                />
              )}
              {state.step === 5 && (
                <StepDetails
                  details={state.details}
                  onChange={(details) => update("details", details)}
                />
              )}
              {state.step === 6 && (
                <StepContact
                  fullName={state.fullName}
                  email={state.email}
                  phone={state.phone}
                  onFullNameChange={(fullName) => update("fullName", fullName)}
                  onEmailChange={(email) => update("email", email)}
                  onPhoneChange={(phone) => update("phone", phone)}
                />
              )}
              {state.step === 7 && <StepSummary state={state} />}
            </div>

            {submitStatus === "error" && (
              <p className="mt-4 text-sm text-orange">
                Une erreur est survenue lors de l&apos;envoi. Merci de
                réessayer.
              </p>
            )}

            <FormNavigation
              step={state.step}
              totalSteps={TOTAL_STEPS}
              onPrev={prev}
              onNext={next}
              onSubmit={handleSubmit}
              submitting={submitStatus === "loading"}
              canContinue={isStepValid(state)}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
