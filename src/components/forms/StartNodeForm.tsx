/**
 * Start Node Configuration Form
 * 
 * This form allows users to configure the Start node properties.
 * Uses react-hook-form for form state management and validation.
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { StartNodeData } from '../../types';

interface StartNodeFormProps {
  data: StartNodeData;
  onSubmit: (data: StartNodeData) => void;
  onCancel: () => void;
}

interface FormData {
  title: string;
  metadataKey?: string;
  metadataValue?: string;
}

export const StartNodeForm: React.FC<StartNodeFormProps> = ({ data, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      title: data.title || '',
      metadataKey: '',
      metadataValue: '',
    },
  });

  const metadata = data.metadata || {};
  const metadataEntries = Object.entries(metadata);

  const onFormSubmit = (formData: FormData) => {
    onSubmit({
      ...data,
      title: formData.title,
      metadata: data.metadata, // Keep existing metadata
    });
  };

  const addMetadata = () => {
    const key = watch('metadataKey');
    const value = watch('metadataValue');
    if (key && value) {
      const newMetadata = { ...metadata, [key]: value };
      onSubmit({
        ...data,
        metadata: newMetadata,
      });
      setValue('metadataKey', '');
      setValue('metadataValue', '');
    }
  };

  const removeMetadata = (key: string) => {
    const newMetadata = { ...metadata };
    delete newMetadata[key];
    onSubmit({
      ...data,
      metadata: newMetadata,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="m-0 mb-1 text-lg font-semibold text-gray-900">Configure Start Node</h3>
        <p className="m-0 text-sm text-gray-500">Set up the workflow entry point</p>
      </div>

      <div className="mb-5">
        <label htmlFor="title" className="block mb-1.5 text-sm font-medium text-gray-700">
          Start Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          {...register('title', { required: 'Title is required' })}
          className={`w-full px-3 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 ${
            errors.title ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter start title"
        />
        {errors.title && <span className="block mt-1 text-xs text-red-500">{errors.title.message}</span>}
      </div>

      <div className="mb-5">
        <label className="block mb-1.5 text-sm font-medium text-gray-700">Optional Metadata</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            {...register('metadataKey')}
            placeholder="Key"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
          />
          <input
            type="text"
            {...register('metadataValue')}
            placeholder="Value"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
          />
          <button
            type="button"
            onClick={addMetadata}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Add
          </button>
        </div>

        {metadataEntries.length > 0 && (
          <div className="mt-2 flex flex-col gap-1.5">
            {metadataEntries.map(([key, value]) => (
              <div key={key} className="flex items-center gap-2 px-2.5 py-1.5 bg-gray-100 rounded text-sm">
                <span className="font-semibold text-gray-700">{key}:</span>
                <span className="flex-1 text-gray-500">{value}</span>
                <button
                  type="button"
                  onClick={() => removeMetadata(key)}
                  className="w-6 h-6 flex items-center justify-center text-red-500 text-xl leading-none bg-transparent border-none cursor-pointer rounded transition-colors hover:bg-red-50"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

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

