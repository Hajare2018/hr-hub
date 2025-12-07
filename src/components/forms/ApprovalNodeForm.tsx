/**
 * Approval Node Configuration Form
 */

import React from 'react';
import { useForm } from 'react-hook-form';
import { ApprovalNodeData } from '../../types';

interface ApprovalNodeFormProps {
  data: ApprovalNodeData;
  onSubmit: (data: ApprovalNodeData) => void;
  onCancel: () => void;
}

interface FormData {
  title: string;
  approverRole: string;
  autoApproveThreshold: number;
}

const APPROVER_ROLES = ['Manager', 'HRBP', 'Director', 'VP', 'CEO'];

export const ApprovalNodeForm: React.FC<ApprovalNodeFormProps> = ({
  data,
  onSubmit,
  onCancel,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      title: data.title || '',
      approverRole: data.approverRole || 'Manager',
      autoApproveThreshold: data.autoApproveThreshold || 0,
    },
  });

  const onFormSubmit = (formData: FormData) => {
    onSubmit({
      ...data,
      title: formData.title,
      approverRole: formData.approverRole,
      autoApproveThreshold: formData.autoApproveThreshold,
    });
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="p-5 bg-white rounded-lg max-w-[400px] max-h-[80vh] overflow-y-auto">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h3 className="m-0 mb-1 text-lg font-semibold text-gray-900">Configure Approval Node</h3>
        <p className="m-0 text-sm text-gray-500">Set up the approval requirements</p>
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
          placeholder="Enter approval title"
        />
        {errors.title && <span className="block mt-1 text-xs text-red-500">{errors.title.message}</span>}
      </div>

      <div className="mb-5">
        <label htmlFor="approverRole" className="block mb-1.5 text-sm font-medium text-gray-700">
          Approver Role <span className="text-red-500">*</span>
        </label>
        <select
          id="approverRole"
          {...register('approverRole', { required: 'Approver role is required' })}
          className={`w-full px-3 py-2 border rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10 ${
            errors.approverRole ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          {APPROVER_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>
        {errors.approverRole && (
          <span className="block mt-1 text-xs text-red-500">{errors.approverRole.message}</span>
        )}
      </div>

      <div className="mb-5">
        <label htmlFor="autoApproveThreshold" className="block mb-1.5 text-sm font-medium text-gray-700">Auto-Approve Threshold</label>
        <input
          id="autoApproveThreshold"
          type="number"
          {...register('autoApproveThreshold', { min: 0, valueAsNumber: true })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm transition-colors focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500/10"
          placeholder="0"
        />
        <small className="block mt-1 text-xs text-gray-500">
          Automatically approve if certain conditions are met (0 = disabled)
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

