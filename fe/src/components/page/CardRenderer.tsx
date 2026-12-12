import React from 'react';
import type { IComponent } from '../../types/page';
import { BaseCard } from '../base/BaseCard';
import { CARD_REGISTRY } from './cardRegistry';

export interface CardRendererProps {
  component: IComponent;
}

export const CardRenderer: React.FC<CardRendererProps> = ({ component }) => {
  const TemplateComponent = CARD_REGISTRY[component.templateId];

  if (!TemplateComponent) {
    return (
      <BaseCard
        title={component.title}
        isCollapsible={component.isCollapsible}
        error={`Unknown card template "${component.templateId}"`}
      />
    );
  }

  // Merge injected `values` into `fields`, preserving static `type` and `styles`
  const hydratedFields = component.fields.map((field) => {
    if (component.values && Object.prototype.hasOwnProperty.call(component.values, field.name)) {
      return {
        ...field,
        value: component.values[field.name],
      };
    }
    return field;
  });

  return <TemplateComponent {...component} fields={hydratedFields} />;
};
