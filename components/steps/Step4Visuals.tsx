
import React from 'react';
import type { FormData } from '../../types';
import Card from '../common/Card';
import TextArea from '../common/TextArea';

interface Step4Props {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const Step4Visuals: React.FC<Step4Props> = ({ formData, handleChange }) => {
  return (
    <Card title="Visual Integration" description="Enhance your post with a unique, AI-generated header image.">
      <div className="flex items-center space-x-3">
        <input
          id="generateImage"
          name="generateImage"
          type="checkbox"
          className="h-5 w-5 rounded bg-slate-700 border-slate-600 text-sky-500 focus:ring-sky-500"
          checked={formData.generateImage}
          onChange={handleChange}
        />
        <label htmlFor="generateImage" className="font-medium text-slate-200">
          Generate Header Image
        </label>
      </div>
      {formData.generateImage && (
        <TextArea
          label="Image Prompt (Optional)"
          id="imagePrompt"
          name="imagePrompt"
          value={formData.imagePrompt}
          onChange={handleChange}
          placeholder={`Leave blank to auto-generate from topic, or describe the image you want. e.g., "A futuristic city with flying cars, photorealistic".`}
        />
      )}
    </Card>
  );
};

export default Step4Visuals;
