import { useState } from 'react';

const CATEGORICAL_OPTIONS = {
  BusinessTravel: ['Travel_Rarely', 'Travel_Frequently', 'Non-Travel'],
  Department: ['Research & Development', 'Sales', 'Human Resources'],
  EducationField: ['Life Sciences', 'Medical', 'Marketing', 'Technical Degree', 'Other', 'Human Resources'],
  Gender: ['Male', 'Female'],
  JobRole: ['Sales Executive', 'Research Scientist', 'Laboratory Technician', 'Manufacturing Director', 'Healthcare Representative', 'Manager', 'Sales Representative', 'Research Director', 'Human Resources'],
  MaritalStatus: ['Married', 'Single', 'Divorced'],
  Over18: ['Y'],
  OverTime: ['No', 'Yes']
};

const INITIAL_STATE = {
  Age: 30, BusinessTravel: 'Travel_Rarely', DailyRate: 800, Department: 'Research & Development',
  DistanceFromHome: 10, Education: 3, EducationField: 'Life Sciences', EmployeeCount: 1,
  EnvironmentSatisfaction: 3, Gender: 'Male', HourlyRate: 60, JobInvolvement: 3,
  JobLevel: 2, JobRole: 'Research Scientist', JobSatisfaction: 3, MaritalStatus: 'Married',
  MonthlyIncome: 5000, MonthlyRate: 15000, NumCompaniesWorked: 2, Over18: 'Y',
  OverTime: 'No', PercentSalaryHike: 15, PerformanceRating: 3, RelationshipSatisfaction: 3,
  StandardHours: 80, StockOptionLevel: 1, TotalWorkingYears: 10, TrainingTimesLastYear: 3,
  WorkLifeBalance: 3, YearsAtCompany: 5, YearsInCurrentRole: 3, YearsSinceLastPromotion: 1,
  YearsWithCurrManager: 3
};

const SECTIONS = [
  {
    title: 'Personal Information',
    fields: ['Age', 'Gender', 'MaritalStatus', 'DistanceFromHome', 'Education', 'EducationField']
  },
  {
    title: 'Job Details',
    fields: ['Department', 'JobRole', 'JobLevel', 'JobInvolvement', 'BusinessTravel', 'OverTime']
  },
  {
    title: 'Satisfaction & Performance',
    fields: ['EnvironmentSatisfaction', 'JobSatisfaction', 'RelationshipSatisfaction', 'WorkLifeBalance', 'PerformanceRating']
  },
  {
    title: 'Compensation',
    fields: ['DailyRate', 'HourlyRate', 'MonthlyIncome', 'MonthlyRate', 'PercentSalaryHike', 'StockOptionLevel']
  },
  {
    title: 'Tenure & History',
    fields: ['NumCompaniesWorked', 'TotalWorkingYears', 'TrainingTimesLastYear', 'YearsAtCompany', 'YearsInCurrentRole', 'YearsSinceLastPromotion', 'YearsWithCurrManager']
  }
];

// Hidden fields that don't need to be rendered in the form
const HIDDEN_FIELDS = ['EmployeeCount', 'Over18', 'StandardHours'];

export default function PredictionForm({ onSubmit, isLoading }) {
  const [formData, setFormData] = useState(INITIAL_STATE);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="prediction-form" onSubmit={handleSubmit}>
      {SECTIONS.map((section, idx) => (
        <div key={idx} className="form-section">
          <h3>{section.title}</h3>
          <div className="form-grid">
            {section.fields.map(field => (
              <div key={field} className="form-group">
                <label htmlFor={field}>{field.replace(/([A-Z])/g, ' $1').trim()}</label>
                {CATEGORICAL_OPTIONS[field] ? (
                  <div className="select-wrapper">
                    <select
                      id={field}
                      name={field}
                      value={formData[field]}
                      onChange={handleChange}
                      required
                    >
                      {CATEGORICAL_OPTIONS[field].map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <input
                    type="number"
                    id={field}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                    required
                    min="0"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
      
      <div className="form-actions">
        <button type="submit" className="submit-btn" disabled={isLoading}>
          {isLoading ? (
            <span className="loader-text">
              <span className="spinner"></span> Analyzing...
            </span>
          ) : (
            'Predict Attrition'
          )}
        </button>
      </div>
    </form>
  );
}
