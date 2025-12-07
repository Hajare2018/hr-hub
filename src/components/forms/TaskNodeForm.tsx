/**
 * Task Node Configuration Form
 * 
 * Allows configuration of task nodes including assignee and due date.
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { TaskNodeData } from '../../types';

interface TaskNodeFormProps {
  data: TaskNodeData;
  onSubmit: (data: TaskNodeData) => void;
  onCancel: () => void;
}

interface FormData {
  title: string;
  description: string;
  assignee: string;
  dueDate: string;
  customKey?: string;
  customValue?: string;
}

export const TaskNodeForm: React.FC<TaskNodeFormProps> = ({ data, onSubmit, onCancel }) => {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      title: data.title || '',
      description: data.description || '',
      assignee: data.assignee || '',
      dueDate: data.dueDate || '',
      customKey: '',
      customValue: '',
    },
  });

  const customFields = data.customFields || {};
  const customEntries = Object.entries(customFields);

  const onFormSubmit = (formData: FormData) => {
    onSubmit({
      ...data,
      title: formData.title,
      description: formData.description,
      assignee: formData.assignee,
      dueDate: formData.dueDate,
      customFields: data.customFields,
    });
  };

  const addCustomField = () => {
    const key = watch('customKey');
    const value = watch('customValue');
    if (key && value) {
      const newFields = { ...customFields, [key]: value };
      onSubmit({
        ...data,
        customFields: newFields,
      });
      setValue('customKey', '');
      setValue('customValue', '');
    }
  };

  const removeCustomField = (key: string) => {
    const newFields = { ...customFields };
    delete newFields[key];
    onSubmit({
      ...data,
      customFields: newFields,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="m-0 mb-1 text-lg font-semibold text-gray-900">Configure Task Node</h3>
        <p className="m-0 text-sm text-gray-500">Set up the human task details</p>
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
          placeholder="Enter task title"
        />
        {errors.title && <span className="block mt-1 text-xs text-red-500">{errors.title.message}</span>}
      </div>

      <div className="mb-5">
        <label htmlFor="description" className="block mb-1.5 text-sm font-medium text-gray-700">Description</label>
        <textarea
          id="description"
          {...register('description')}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 resize-y min-h-[80px]"
          placeholder="Enter task description"
        />
      </div>

      <div className="mb-5">
        <label htmlFor="assignee" className="block mb-1.5 text-sm font-medium text-gray-700">
          Assignee <span className="text-red-500">*</span>
        </label>
        <input
          id="assignee"
          type="text"
          {...register('assignee', { required: 'Assignee is required' })}
          className={`w-full px-3 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 ${
            errors.assignee ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter assignee name or email"
        />
        {errors.assignee && <span className="block mt-1 text-xs text-red-500">{errors.assignee.message}</span>}
      </div>

      <div className="mb-5">
        <label htmlFor="dueDate" className="block mb-1.5 text-sm font-medium text-gray-700">Due Date</label>
        <input
          id="dueDate"
          type="date"
          {...register('dueDate')}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
        />
      </div>

      <div className="mb-5">
        <label className="block mb-1.5 text-sm font-medium text-gray-700">Custom Fields (Key-Value)</label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            {...register('customKey')}
            placeholder="Key"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
          />
          <input
            type="text"
            {...register('customValue')}
            placeholder="Value"
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
          />
          <button
            type="button"
            onClick={addCustomField}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Add
          </button>
        </div>

        {customEntries.length > 0 && (
          <div className="mt-2 flex flex-col gap-1.5">
            {customEntries.map(([key, value]) => (
              <div key={key} className="flex items-center gap-2 px-2.5 py-1.5 bg-gray-100 rounded text-sm">
                <span className="font-semibold text-gray-700">{key}:</span>
                <span className="flex-1 text-gray-500">{value}</span>
                <button
                  type="button"
                  onClick={() => removeCustomField(key)}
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

