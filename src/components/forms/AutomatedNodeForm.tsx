/**
 * Automated Step Node Configuration Form
 * 
 * This form dynamically shows parameters based on the selected automation action.
 */

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AutomatedStepNodeData, AutomationAction } from '../../types';
import { getAutomations } from '../../api/mockApi';

interface AutomatedNodeFormProps {
  data: AutomatedStepNodeData;
  onSubmit: (data: AutomatedStepNodeData) => void;
  onCancel: () => void;
}

interface FormData {
  title: string;
  actionId: string;
}

export const AutomatedNodeForm: React.FC<AutomatedNodeFormProps> = ({
  data,
  onSubmit,
  onCancel,
}) => {
  const [automations, setAutomations] = useState<AutomationAction[]>([]);
  const [selectedAction, setSelectedAction] = useState<AutomationAction | null>(null);
  const [actionParams, setActionParams] = useState<Record<string, string>>(data.actionParams || {});

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: data.title || '',
      actionId: data.actionId || '',
    },
  });

  const selectedActionId = watch('actionId');

  // Load available automations
  useEffect(() => {
    getAutomations().then(setAutomations);
  }, []);

  // Update selected action when actionId changes
  useEffect(() => {
    const action = automations.find((a) => a.id === selectedActionId);
    setSelectedAction(action || null);
    
    // Reset params when action changes
    if (action) {
      const newParams: Record<string, string> = {};
      action.params.forEach((param: string) => {
        newParams[param] = actionParams[param] || '';
      });
      setActionParams(newParams);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedActionId, automations]);

  // Set initial selected action
  useEffect(() => {
    if (data.actionId && automations.length > 0) {
      const action = automations.find((a) => a.id === data.actionId);
      if (action) {
        setSelectedAction(action);
      }
    }
  }, [data.actionId, automations]);

  const onFormSubmit = (formData: FormData) => {
    onSubmit({
      ...data,
      title: formData.title,
      actionId: formData.actionId,
      actionParams,
    });
  };

  const updateParam = (paramName: string, value: string) => {
    setActionParams((prev) => ({
      ...prev,
      [paramName]: value,
    }));
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="m-0 mb-1 text-lg font-semibold text-gray-900">Configure Automated Step</h3>
        <p className="m-0 text-sm text-gray-500">Choose an automation action and configure parameters</p>
      </div>

      <div className="mb-5">
        <label htmlFor="title" className="block mb-1.5 text-sm font-medium text-gray-700">
          Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          {...register('title', { required: 'Title is required' })}
          className={`w-full px-3 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter step title"
        />
        {errors.title && <span className="block mt-1 text-xs text-red-500">{errors.title.message}</span>}
      </div>

      <div className="mb-5">
        <label htmlFor="actionId" className="block mb-1.5 text-sm font-medium text-gray-700">
          Automation Action <span className="text-red-500">*</span>
        </label>
        <select
          id="actionId"
          {...register('actionId', { required: 'Action is required' })}
          className={`w-full px-3 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 ${
            errors.actionId ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select an action...</option>
          {automations.map((automation) => (
            <option key={automation.id} value={automation.id}>
              {automation.label}
            </option>
          ))}
        </select>
        {errors.actionId && <span className="block mt-1 text-xs text-red-500">{errors.actionId.message}</span>}
        {selectedAction?.description && (
          <small className="block mt-1 text-xs text-gray-500">{selectedAction.description}</small>
        )}
      </div>

      {selectedAction && selectedAction.params.length > 0 && (
        <div className="mb-5">
          <label className="block mb-1.5 text-sm font-medium text-gray-700">Action Parameters</label>
          {selectedAction.params.map((param: string) => (
            <div key={param} className="mb-3">
              <label htmlFor={`param-${param}`} className="block mb-1.5 text-xs font-medium text-gray-700">
                {param.charAt(0).toUpperCase() + param.slice(1)}
              </label>
              <input
                id={`param-${param}`}
                type="text"
                value={actionParams[param] || ''}
                onChange={(e) => updateParam(param, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
                placeholder={`Enter ${param}`}
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-3 justify-end mt-6 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-5 py-2.5 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-5 py-2.5 bg-primary-500 text-white rounded-md text-sm font-medium hover:bg-primary-600 transition-colors"
        >
          Save
        </button>
      </div>
    </form>
  );
};

