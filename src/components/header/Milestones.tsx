import { MILESTONES, type Milestone } from "../../types";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import StepConnector, { stepConnectorClasses } from "@mui/material/StepConnector";
import { styled } from "@mui/material/styles";
import type { StepIconProps } from "@mui/material/StepIcon";

const DOT = 12; // diameter of the step dot in px

// Custom connector: 2px line, centered under dots for alternativeLabel
const Connector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: DOT / 2, // center the line vertically through the dot
    left: `calc(-50% + ${DOT / 2}px)`,
    right: `calc(50% + ${DOT / 2}px)`,
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 2,
    border: 0,
    backgroundColor: theme.palette.mode === 'dark' ? '#374151' : '#e5e7eb',
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.primary.main,
  },
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: {
    backgroundColor: theme.palette.primary.main,
  },
}));

// Small dot that matches your prior design (completed = solid, current = solid with soft ring)
const Dot = styled('span')(({ theme }) => ({
  width: DOT,
  height: DOT,
  borderRadius: '50%',
  display: 'block',
  boxShadow: `0 0 0 2px ${theme.palette.divider} inset`,
  backgroundColor: 'transparent',
  '&.active': {
    backgroundColor: theme.palette.primary.main,
    boxShadow: `0 0 0 2px ${theme.palette.primary.light} inset`,
  },
  '&.completed': {
    backgroundColor: theme.palette.primary.main,
    boxShadow: `0 0 0 2px ${theme.palette.primary.main} inset`,
  },
}));

function DotIcon(props: StepIconProps) {
  const { active, completed, className } = props;
  return <Dot className={`${className} ${active ? "active" : ""} ${completed ? "completed" : ""}`} />;
}

export function Milestones({
  current,
  onChange,
}: {
  current: Milestone;
  onChange?: (m: Milestone) => void;
}) {
  const activeStep = Math.max(0, MILESTONES.indexOf(current));

  return (
    <Stepper
      alternativeLabel
      activeStep={activeStep}
      connector={<Connector />}
      sx={{ width: '100%', p: 0, pt: 0.5, '& .MuiStep-root': { px: 0.5 } }}
    >
      {MILESTONES.map((label, index) => (
        <Step
          key={label}
        >
          <StepLabel
            slots={{ stepIcon: DotIcon }}
            sx={{
              cursor: onChange ? "pointer" : "default",
              "& .MuiStepLabel-iconContainer": { cursor: onChange ? "pointer" : "default" },
              "& .MuiStepLabel-labelContainer": { cursor: onChange ? "pointer" : "default" },
              "& .MuiStepLabel-label": {
                fontSize: 12,
                fontWeight: index === activeStep ? 700 : 500,
                whiteSpace: "nowrap",
              },
            }}
            onClick={() => onChange?.(label)}
          >
            {label}
          </StepLabel>
        </Step>
      ))}
    </Stepper>
  );
}
