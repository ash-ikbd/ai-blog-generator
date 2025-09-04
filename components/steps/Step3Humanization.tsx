
import React from 'react';
import type { FormData } from '../../types';
import { TONE_OPTIONS } from '../../constants';
import Card from '../common/Card';
import Select from '../common/Select';

interface Step3Props {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Step3Humanization: React.FC<Step3Props> = ({ formData, handleChange }) => {
  return (
    <Card title="Humanization Controls" description="Infuse personality into your content by selecting the desired tone.">
      <Select
        label="Tone of Voice"
        id="tone"
        name="tone"
        value={formData.tone}
        onChange={handleChange}
        options={TONE_OPTIONS}
      />
    </Card>
  );
};

export default Step3Humanization;
