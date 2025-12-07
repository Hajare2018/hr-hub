/**
 * End Node Configuration Form
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { EndNodeData } from '../../types';

interface EndNodeFormProps {
  data: EndNodeData;
  onSubmit: (data: EndNodeData) => void;
  onCancel: () => void;
}

interface FormData {
  endMessage: string;
  summaryFlag: boolean;
}

export const EndNodeForm: React.FC<EndNodeFormProps> = ({ data, onSubmit, onCancel }) => {
  const { register, handleSubmit } = useForm<FormData>({
    defaultValues: {
      endMessage: data.endMessage || 'Workflow completed successfully',
      summaryFlag: data.summaryFlag || false,
    },
  });

  const onFormSubmit = (formData: FormData) => {
    onSubmit({
      ...data,
      endMessage: formData.endMessage,
      summaryFlag: formData.summaryFlag,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="m-0 mb-1 text-lg font-semibold text-gray-900">Configure End Node</h3>
        <p className="m-0 text-sm text-gray-500">Set up the workflow completion message</p>
      </div>

      <div className="mb-5">
        <label htmlFor="endMessage" className="block mb-1.5 text-sm font-medium text-gray-700">End Message</label>
        <textarea
          id="endMessage"
          {...register('endMessage')}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 resize-y min-h-[80px]"
          placeholder="Enter completion message"
        />
      </div>

      <div className="mb-5">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register('summaryFlag')} className="w-[18px] h-[18px] cursor-pointer" />
          <span className="block mb-1.5 text-sm font-medium text-gray-700">Show Summary Flag</span>
        </label>
        <small className="block mt-1 text-xs text-gray-500">
          Display a summary when the workflow completes
        </small>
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

