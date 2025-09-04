
import React from 'react';
import type { FormData } from '../../types';
import Card from '../common/Card';
import Input from '../common/Input';

interface Step1Props {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Step1Topic: React.FC<Step1Props> = ({ formData, handleChange }) => {
  return (
    <Card title="Topic Intelligence" description="Define the core subject of your blog post. What do you want to write about?">
      <Input
        label="Blog Topic"
        id="topic"
        name="topic"
        value={formData.topic}
        onChange={handleChange}
        placeholder="e.g., The Future of Renewable Energy"
        required
      />
      <Input
        label="Primary Keywords"
        id="keywords"
        name="keywords"
        value={formData.keywords}
        onChange={handleChange}
        placeholder="e.g., solar power, wind turbines, sustainable tech"
        required
      />
    </Card>
  );
};

export default Step1Topic;
