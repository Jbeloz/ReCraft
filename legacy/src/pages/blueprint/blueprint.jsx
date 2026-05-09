import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageShell from '../../components/layout/PageShell';
import { fetchBlueprintById } from '../../api';
import BlueprintHeader from './components/BlueprintHeader';
import BlueprintAside from './components/BlueprintAside';
import BlueprintWizard from './components/BlueprintWizard';
import BlueprintSubmit from './components/BlueprintSubmit';

const BODY = {
  display: 'flex', alignItems: 'flex-start', gap: '2rem',
  padding: '2.5rem 8vw', maxWidth: '1400px', margin: '0 auto',
};

function Blueprint() {
  const { id } = useParams();
  const [blueprint, setBlueprint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setLoading(true);
    setCurrentStep(0);
    setFinished(false);
    fetchBlueprintById(id).then(data => {
      setBlueprint(data);
      setLoading(false);
    });
  }, [id]);

  if (loading || !blueprint) {
    return (
      <PageShell>
        <p style={{ padding: '2rem 8vw', color: '#6b7280' }}>Loading blueprint…</p>
      </PageShell>
    );
  }

  const totalSteps = blueprint.steps.length;
  const step = blueprint.steps[currentStep];
  const progressPct = Math.round(((finished ? totalSteps : currentStep) / totalSteps) * 100);

  function goNext() {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(c => c + 1);
    } else {
      setFinished(true);
    }
  }

  function goBack() {
    if (finished) {
      setFinished(false);
    } else if (currentStep > 0) {
      setCurrentStep(c => c - 1);
    }
  }

  return (
    <PageShell>
      <BlueprintHeader blueprint={blueprint} />

      {!finished && (
        <div style={BODY}>
          <BlueprintAside
            blueprint={blueprint}
            currentStep={currentStep}
            totalSteps={totalSteps}
            progressPct={progressPct}
          />
          <BlueprintWizard
            blueprint={blueprint}
            step={step}
            currentStep={currentStep}
            totalSteps={totalSteps}
            onSetStep={setCurrentStep}
            onBack={goBack}
            onNext={goNext}
          />
        </div>
      )}

      {finished && (
        <BlueprintSubmit
          blueprint={blueprint}
          totalSteps={totalSteps}
          onBackToSteps={() => { setFinished(false); setCurrentStep(totalSteps - 1); }}
        />
      )}
    </PageShell>
  );
}

export default Blueprint;
