
import React from 'react';
import type { FormData } from '../../types';
import { WORD_COUNT_OPTIONS, CONTENT_TYPE_OPTIONS } from '../../constants';
import Card from '../common/Card';
import Select from '../common/Select';

interface Step2Props {
  formData: FormData;
  handleChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const Step2Architecture: React.FC<Step2Props> = ({ formData, handleChange }) => {
  return (
    <Card title="Content Architecture" description="Structure your content by defining its length and format.">
      <Select
        label="Approximate Word Count"
        id="wordCount"
        name="wordCount"
        value={formData.wordCount}
        onChange={handleChange}
        options={WORD_COUNT_OPTIONS}
      />
      <Select
        label="Content Format"
        id="contentType"
        name="contentType"
        value={formData.contentType}
        onChange={handleChange}
        options={CONTENT_TYPE_OPTIONS}
      />
    </Card>
  );
};

export default Step2Architecture;
