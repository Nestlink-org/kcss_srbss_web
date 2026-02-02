"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const MemberFormPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    firstName: '',
    lastName: '',
    nationalId: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    
    // Step 2: Contact Information
    email: '',
    phone: '',
    alternatePhone: '',
    postalAddress: '',
    physicalAddress: '',
    county: '',
    
    // Step 3: Employment Information
    employerName: '',
    employerAddress: '',
    jobTitle: '',
    employeeNumber: '',
    dateOfEmployment: '',
    monthlyIncome: '',
    
    // Step 4: Bank Information
    bankName: '',
    branchName: '',
    accountName: '',
    accountNumber: '',
    mpesaNumber: '',
    
    // Step 5: Beneficiaries
    beneficiaries: [
      { name: '', relationship: '', percentage: '', idNumber: '' }
    ],
    
    // Step 6: Investment Preferences
    investmentGoal: '',
    riskAppetite: '',
    contributionAmount: '',
    contributionFrequency: 'monthly',
    investmentOptions: [] as string[],
    
    // Step 7: Documents
    idDocument: null as File | null,
    passportPhoto: null as File | null,
    payslip: null as File | null,
    kraPin: null as File | null,
    
    // Terms
    agreeTerms: false,
    agreeMarketing: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Steps configuration
  const steps = [
    { number: 1, title: 'Personal Info', description: 'Basic personal information' },
    { number: 2, title: 'Contact Details', description: 'How to reach you' },
    { number: 3, title: 'Employment', description: 'Work and income details' },
    { number: 4, title: 'Bank Details', description: 'Payment information' },
    { number: 5, title: 'Beneficiaries', description: 'Nomination details' },
    { number: 6, title: 'Preferences', description: 'Investment choices' },
    { number: 7, title: 'Documents', description: 'Upload required files' },
    { number: 8, title: 'Review', description: 'Final confirmation' }
  ];

  // Investment options
  const investmentOptions = [
    { id: 'rgf', name: 'Retirement Growth Fund', description: 'Equity focused growth fund' },
    { id: 'sif', name: 'Secure Income Fund', description: 'Conservative bond fund' },
    { id: 'baf', name: 'Balanced Advantage Fund', description: 'Hybrid balanced fund' },
    { id: 'tif', name: 'Technology Innovation Fund', description: 'High-growth tech fund' },
    { id: 'sff', name: 'Sustainable Future Fund', description: 'ESG focused investments' },
    { id: 'mmf', name: 'Money Market Fund', description: 'Liquid cash management' }
  ];

  // Risk appetite options
  const riskOptions = [
    { value: 'conservative', label: 'Conservative', description: 'Low risk, stable returns' },
    { value: 'moderate', label: 'Moderate', description: 'Balanced risk and returns' },
    { value: 'growth', label: 'Growth', description: 'Higher risk for better returns' },
    { value: 'aggressive', label: 'Aggressive', description: 'Highest risk tolerance' }
  ];

  // Contribution frequency options
  const frequencyOptions = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'bi-annually', label: 'Bi-Annually' },
    { value: 'annually', label: 'Annually' }
  ];

  // Handle input changes
  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  // Add beneficiary
  const addBeneficiary = () => {
    setFormData(prev => ({
      ...prev,
      beneficiaries: [
        ...prev.beneficiaries,
        { name: '', relationship: '', percentage: '', idNumber: '' }
      ]
    }));
  };

  // Remove beneficiary
  const removeBeneficiary = (index: number) => {
    if (formData.beneficiaries.length > 1) {
      setFormData(prev => ({
        ...prev,
        beneficiaries: prev.beneficiaries.filter((_, i) => i !== index)
      }));
    }
  };

  // Update beneficiary
  const updateBeneficiary = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      beneficiaries: prev.beneficiaries.map((beneficiary, i) =>
        i === index ? { ...beneficiary, [field]: value } : beneficiary
      )
    }));
  };

  // Toggle investment option
  const toggleInvestmentOption = (optionId: string) => {
    setFormData(prev => {
      const currentOptions = [...prev.investmentOptions];
      if (currentOptions.includes(optionId)) {
        return {
          ...prev,
          investmentOptions: currentOptions.filter(id => id !== optionId)
        };
      } else {
        return {
          ...prev,
          investmentOptions: [...currentOptions, optionId]
        };
      }
    });
  };

  // Handle file upload
  const handleFileUpload = (field: string, file: File | null) => {
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({
          ...prev,
          [field]: 'File size must be less than 5MB'
        }));
        return;
      }

      const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        setErrors(prev => ({
          ...prev,
          [field]: 'Only JPEG, PNG, and PDF files are allowed'
        }));
        return;
      }
    }

    handleInputChange(field, file);
  };

  // Validate current step
  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    switch (currentStep) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.nationalId.trim()) newErrors.nationalId = 'National ID is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';
        break;

      case 2:
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.physicalAddress.trim()) newErrors.physicalAddress = 'Physical address is required';
        break;

      case 3:
        if (!formData.employerName.trim()) newErrors.employerName = 'Employer name is required';
        if (!formData.monthlyIncome) newErrors.monthlyIncome = 'Monthly income is required';
        break;

      case 4:
        if (!formData.bankName.trim()) newErrors.bankName = 'Bank name is required';
        if (!formData.accountNumber.trim()) newErrors.accountNumber = 'Account number is required';
        break;

      case 5:
        const totalPercentage = formData.beneficiaries.reduce((sum, b) => {
          const percentage = parseFloat(b.percentage) || 0;
          return sum + percentage;
        }, 0);
        
        if (Math.abs(totalPercentage - 100) > 0.01) {
          newErrors.beneficiaries = `Total beneficiary percentage must equal 100% (currently ${totalPercentage.toFixed(1)}%)`;
        }
        break;

      case 6:
        if (!formData.investmentGoal.trim()) newErrors.investmentGoal = 'Investment goal is required';
        if (!formData.riskAppetite) newErrors.riskAppetite = 'Risk appetite is required';
        if (!formData.contributionAmount) newErrors.contributionAmount = 'Contribution amount is required';
        break;

      case 7:
        if (!formData.idDocument) newErrors.idDocument = 'ID document is required';
        if (!formData.passportPhoto) newErrors.passportPhoto = 'Passport photo is required';
        break;

      case 8:
        if (!formData.agreeTerms) newErrors.agreeTerms = 'You must agree to the terms and conditions';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Next step
  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  // Previous step
  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Submit form
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateStep()) return;
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Form submitted:', formData);
      alert('Application submitted successfully!');
      
      // Reset form or redirect
      // window.location.href = '/success';
      
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calculate total beneficiary percentage
  const calculateTotalPercentage = () => {
    return formData.beneficiaries.reduce((sum, b) => {
      return sum + (parseFloat(b.percentage) || 0);
    }, 0);
  };

  // Format currency
  const formatCurrency = (amount: string) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0
    }).format(parseFloat(amount) || 0);
  };

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6">
                <span className="text-white font-semibold">Become a Member</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Join Our <span className="text-orange-400">Retirement</span> Scheme
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                Start your journey towards financial security. Complete this form to become a member 
                of our retirement benefits scheme.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="py-8 bg-white shadow-sm">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-between gap-4">
              {steps.map((step) => (
                <div
                  key={step.number}
                  className={`flex items-center gap-3 cursor-pointer ${
                    currentStep >= step.number ? 'opacity-100' : 'opacity-50'
                  }`}
                  onClick={() => setCurrentStep(step.number)}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                    currentStep === step.number
                      ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white scale-110'
                      : currentStep > step.number
                      ? 'bg-linear-to-r from-green-500 to-green-600 text-white'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {currentStep > step.number ? '✓' : step.number}
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-sm font-semibold text-blue-700">Step {step.number}</div>
                    <div className="text-xs text-blue-600">{step.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
            {/* Form Content */}
            <form onSubmit={handleSubmit} className="p-6 md:p-8 text-black">
              <AnimatePresence mode="wait">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Personal Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.firstName ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter your first name"
                        />
                        {errors.firstName && (
                          <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange('lastName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.lastName ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter your last name"
                        />
                        {errors.lastName && (
                          <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          National ID Number *
                        </label>
                        <input
                          type="text"
                          value={formData.nationalId}
                          onChange={(e) => handleInputChange('nationalId', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.nationalId ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter your national ID"
                        />
                        {errors.nationalId && (
                          <p className="mt-1 text-sm text-red-600">{errors.nationalId}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Date of Birth *
                        </label>
                        <input
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.dateOfBirth ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        />
                        {errors.dateOfBirth && (
                          <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Gender *
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {['Male', 'Female', 'Other'].map((gender) => (
                            <button
                              key={gender}
                              type="button"
                              onClick={() => handleInputChange('gender', gender.toLowerCase())}
                              className={`py-3 rounded-xl border transition-all duration-300 ${
                                formData.gender === gender.toLowerCase()
                                  ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                                  : 'border-blue-200 hover:border-blue-300 text-blue-600'
                              }`}
                            >
                              {gender}
                            </button>
                          ))}
                        </div>
                        {errors.gender && (
                          <p className="mt-1 text-sm text-red-600">{errors.gender}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Marital Status
                        </label>
                        <select
                          value={formData.maritalStatus}
                          onChange={(e) => handleInputChange('maritalStatus', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select marital status</option>
                          <option value="single">Single</option>
                          <option value="married">Married</option>
                          <option value="divorced">Divorced</option>
                          <option value="widowed">Widowed</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Contact Information */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Contact Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.email ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="your.email@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Primary Phone *
                        </label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.phone ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="07XX XXX XXX"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Alternate Phone
                        </label>
                        <input
                          type="tel"
                          value={formData.alternatePhone}
                          onChange={(e) => handleInputChange('alternatePhone', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="07XX XXX XXX"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          Physical Address *
                        </label>
                        <input
                          type="text"
                          value={formData.physicalAddress}
                          onChange={(e) => handleInputChange('physicalAddress', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.physicalAddress ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="House number, Street, Town"
                        />
                        {errors.physicalAddress && (
                          <p className="mt-1 text-sm text-red-600">{errors.physicalAddress}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          Postal Address
                        </label>
                        <input
                          type="text"
                          value={formData.postalAddress}
                          onChange={(e) => handleInputChange('postalAddress', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="P.O. Box"
                        />
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          County
                        </label>
                        <select
                          value={formData.county}
                          onChange={(e) => handleInputChange('county', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select county</option>
                          <option value="nairobi">Nairobi</option>
                          <option value="mombasa">Mombasa</option>
                          <option value="kisumu">Kisumu</option>
                          <option value="nakuru">Nakuru</option>
                          <option value="kiambu">Kiambu</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Employment Information */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Employment Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          Employer Name *
                        </label>
                        <input
                          type="text"
                          value={formData.employerName}
                          onChange={(e) => handleInputChange('employerName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.employerName ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter your employer's name"
                        />
                        {errors.employerName && (
                          <p className="mt-1 text-sm text-red-600">{errors.employerName}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          Employer Address
                        </label>
                        <input
                          type="text"
                          value={formData.employerAddress}
                          onChange={(e) => handleInputChange('employerAddress', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Company address"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Job Title
                        </label>
                        <input
                          type="text"
                          value={formData.jobTitle}
                          onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Your position"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Employee Number
                        </label>
                        <input
                          type="text"
                          value={formData.employeeNumber}
                          onChange={(e) => handleInputChange('employeeNumber', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Company ID number"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Date of Employment
                        </label>
                        <input
                          type="date"
                          value={formData.dateOfEmployment}
                          onChange={(e) => handleInputChange('dateOfEmployment', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Monthly Income (Ksh) *
                        </label>
                        <input
                          type="number"
                          value={formData.monthlyIncome}
                          onChange={(e) => handleInputChange('monthlyIncome', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.monthlyIncome ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter amount"
                          min="0"
                        />
                        {errors.monthlyIncome && (
                          <p className="mt-1 text-sm text-red-600">{errors.monthlyIncome}</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Bank Information */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Bank Information</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Bank Name *
                        </label>
                        <select
                          value={formData.bankName}
                          onChange={(e) => handleInputChange('bankName', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.bankName ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                        >
                          <option value="">Select bank</option>
                          <option value="kcb">KCB Bank</option>
                          <option value="equity">Equity Bank</option>
                          <option value="coop">Co-operative Bank</option>
                          <option value="absa">Absa Bank</option>
                          <option value="stanchart">Standard Chartered</option>
                          <option value="ncba">NCBA Bank</option>
                          <option value="dtb">DTB Bank</option>
                          <option value="family">Family Bank</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.bankName && (
                          <p className="mt-1 text-sm text-red-600">{errors.bankName}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Branch Name
                        </label>
                        <input
                          type="text"
                          value={formData.branchName}
                          onChange={(e) => handleInputChange('branchName', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Branch location"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Account Name
                        </label>
                        <input
                          type="text"
                          value={formData.accountName}
                          onChange={(e) => handleInputChange('accountName', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Name as it appears on account"
                        />
                      </div>

                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Account Number *
                        </label>
                        <input
                          type="text"
                          value={formData.accountNumber}
                          onChange={(e) => handleInputChange('accountNumber', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.accountNumber ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="Enter account number"
                        />
                        {errors.accountNumber && (
                          <p className="mt-1 text-sm text-red-600">{errors.accountNumber}</p>
                        )}
                      </div>

                      <div className="md:col-span-2">
                        <label className="block text-blue-700 font-medium mb-2">
                          M-Pesa Number
                        </label>
                        <input
                          type="tel"
                          value={formData.mpesaNumber}
                          onChange={(e) => handleInputChange('mpesaNumber', e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="07XX XXX XXX"
                        />
                        <p className="mt-1 text-sm text-blue-600">
                          For quick contributions and withdrawals
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Beneficiaries */}
                {currentStep === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Beneficiaries</h2>
                    
                    <div className="mb-6">
                      <p className="text-blue-700 mb-4">
                        Add beneficiaries who will receive your retirement benefits in case of any eventuality.
                        Total percentage must equal 100%.
                      </p>
                      
                      {errors.beneficiaries && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl">
                          <p className="text-red-600 font-medium">{errors.beneficiaries}</p>
                        </div>
                      )}
                    </div>

                    <div className="space-y-6">
                      {formData.beneficiaries.map((beneficiary, index) => (
                        <div key={index} className="bg-blue-50 rounded-xl p-6">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-blue-950">Beneficiary {index + 1}</h3>
                            {formData.beneficiaries.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeBeneficiary(index)}
                                className="text-red-600 hover:text-red-700 font-medium"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-blue-700 font-medium mb-2">
                                Full Name
                              </label>
                              <input
                                type="text"
                                value={beneficiary.name}
                                onChange={(e) => updateBeneficiary(index, 'name', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Beneficiary name"
                              />
                            </div>

                            <div>
                              <label className="block text-blue-700 font-medium mb-2">
                                Relationship
                              </label>
                              <select
                                value={beneficiary.relationship}
                                onChange={(e) => updateBeneficiary(index, 'relationship', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              >
                                <option value="">Select relationship</option>
                                <option value="spouse">Spouse</option>
                                <option value="child">Child</option>
                                <option value="parent">Parent</option>
                                <option value="sibling">Sibling</option>
                                <option value="other">Other</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-blue-700 font-medium mb-2">
                                Percentage (%)
                              </label>
                              <input
                                type="number"
                                value={beneficiary.percentage}
                                onChange={(e) => updateBeneficiary(index, 'percentage', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="0-100"
                                min="0"
                                max="100"
                                step="0.1"
                              />
                            </div>

                            <div>
                              <label className="block text-blue-700 font-medium mb-2">
                                ID Number
                              </label>
                              <input
                                type="text"
                                value={beneficiary.idNumber}
                                onChange={(e) => updateBeneficiary(index, 'idNumber', e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="National ID/Passport"
                              />
                            </div>
                          </div>
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={addBeneficiary}
                        className="w-full py-4 border-2 border-dashed border-blue-300 rounded-xl text-blue-600 hover:text-blue-700 hover:border-blue-400 transition-all duration-300"
                      >
                        + Add Another Beneficiary
                      </button>

                      <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-xl">
                        <div className="flex justify-between items-center">
                          <span className="text-green-800 font-medium">Total Percentage:</span>
                          <span className="text-green-700 font-bold text-lg">
                            {calculateTotalPercentage().toFixed(1)}%
                          </span>
                        </div>
                        <div className={`mt-2 text-sm ${
                          Math.abs(calculateTotalPercentage() - 100) <= 0.01 
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          {Math.abs(calculateTotalPercentage() - 100) <= 0.01 
                            ? '✓ Perfect! Total equals 100%'
                            : `Needs ${(100 - calculateTotalPercentage()).toFixed(1)}% more to reach 100%`
                          }
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 6: Investment Preferences */}
                {currentStep === 6 && (
                  <motion.div
                    key="step6"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Investment Preferences</h2>
                    
                    <div className="space-y-8">
                      {/* Investment Goal */}
                      <div>
                        <label className="block text-blue-700 font-medium mb-2">
                          Investment Goal *
                        </label>
                        <textarea
                          value={formData.investmentGoal}
                          onChange={(e) => handleInputChange('investmentGoal', e.target.value)}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.investmentGoal ? 'border-red-500' : 'border-blue-200'
                          } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                          placeholder="What are your retirement goals? (e.g., Retire at 60 with Ksh 10M savings)"
                          rows={3}
                        />
                        {errors.investmentGoal && (
                          <p className="mt-1 text-sm text-red-600">{errors.investmentGoal}</p>
                        )}
                      </div>

                      {/* Risk Appetite */}
                      <div>
                        <label className="block text-blue-700 font-medium mb-3">
                          Risk Appetite *
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                          {riskOptions.map((option) => (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() => handleInputChange('riskAppetite', option.value)}
                              className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                                formData.riskAppetite === option.value
                                  ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500 ring-opacity-50'
                                  : 'border-blue-200 hover:border-blue-300'
                              }`}
                            >
                              <div className="font-medium text-blue-950 mb-1">
                                {option.label}
                              </div>
                              <div className="text-sm text-blue-600">
                                {option.description}
                              </div>
                            </button>
                          ))}
                        </div>
                        {errors.riskAppetite && (
                          <p className="mt-1 text-sm text-red-600">{errors.riskAppetite}</p>
                        )}
                      </div>

                      {/* Contribution Details */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-blue-700 font-medium mb-2">
                            Monthly Contribution (Ksh) *
                          </label>
                          <input
                            type="number"
                            value={formData.contributionAmount}
                            onChange={(e) => handleInputChange('contributionAmount', e.target.value)}
                            className={`w-full px-4 py-3 rounded-xl border ${
                              errors.contributionAmount ? 'border-red-500' : 'border-blue-200'
                            } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                            placeholder="Enter amount"
                            min="0"
                          />
                          {errors.contributionAmount && (
                            <p className="mt-1 text-sm text-red-600">{errors.contributionAmount}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-blue-700 font-medium mb-2">
                            Contribution Frequency
                          </label>
                          <select
                            value={formData.contributionFrequency}
                            onChange={(e) => handleInputChange('contributionFrequency', e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            {frequencyOptions.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Investment Funds */}
                      <div>
                        <label className="block text-blue-700 font-medium mb-3">
                          Select Investment Funds (Choose one or more)
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {investmentOptions.map((option) => (
                            <div
                              key={option.id}
                              onClick={() => toggleInvestmentOption(option.id)}
                              className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                                formData.investmentOptions.includes(option.id)
                                  ? 'border-orange-500 bg-orange-50'
                                  : 'border-blue-200 hover:border-blue-300'
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`w-5 h-5 mt-1 rounded border flex items-center justify-center ${
                                  formData.investmentOptions.includes(option.id)
                                    ? 'bg-orange-500 border-orange-500'
                                    : 'border-blue-300'
                                }`}>
                                  {formData.investmentOptions.includes(option.id) && (
                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                  )}
                                </div>
                                <div>
                                  <div className="font-medium text-blue-950">
                                    {option.name}
                                  </div>
                                  <div className="text-sm text-blue-600 mt-1">
                                    {option.description}
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <p className="mt-2 text-sm text-blue-600">
                          Selected: {formData.investmentOptions.length} fund(s)
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 7: Documents */}
                {currentStep === 7 && (
                  <motion.div
                    key="step7"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Document Upload</h2>
                    
                    <div className="space-y-6">
                      <div className="mb-6">
                        <p className="text-blue-700 mb-4">
                          Please upload the required documents. Maximum file size is 5MB per file.
                          Accepted formats: JPG, PNG, PDF.
                        </p>
                      </div>

                      {/* ID Document */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-blue-950">National ID/Passport *</h3>
                            <p className="text-sm text-blue-600 mt-1">
                              Clear copy of your National ID or Passport (front and back)
                            </p>
                          </div>
                          {formData.idDocument && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Uploaded
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <label className="flex-1">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={(e) => handleFileUpload('idDocument', e.target.files?.[0] || null)}
                              className="hidden"
                            />
                            <div className="cursor-pointer py-3 px-4 border-2 border-dashed border-blue-300 rounded-xl text-center text-blue-600 hover:text-blue-700 hover:border-blue-400 transition-all duration-300">
                              {formData.idDocument ? formData.idDocument.name : 'Click to upload ID document'}
                            </div>
                          </label>
                          {formData.idDocument && (
                            <button
                              type="button"
                              onClick={() => handleInputChange('idDocument', null)}
                              className="px-4 py-3 text-red-600 hover:text-red-700 font-medium"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        {errors.idDocument && (
                          <p className="mt-2 text-sm text-red-600">{errors.idDocument}</p>
                        )}
                      </div>

                      {/* Passport Photo */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-blue-950">Passport Photo *</h3>
                            <p className="text-sm text-blue-600 mt-1">
                              Recent passport-sized photo (white background)
                            </p>
                          </div>
                          {formData.passportPhoto && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Uploaded
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <label className="flex-1">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png"
                              onChange={(e) => handleFileUpload('passportPhoto', e.target.files?.[0] || null)}
                              className="hidden"
                            />
                            <div className="cursor-pointer py-3 px-4 border-2 border-dashed border-blue-300 rounded-xl text-center text-blue-600 hover:text-blue-700 hover:border-blue-400 transition-all duration-300">
                              {formData.passportPhoto ? formData.passportPhoto.name : 'Click to upload passport photo'}
                            </div>
                          </label>
                          {formData.passportPhoto && (
                            <button
                              type="button"
                              onClick={() => handleInputChange('passportPhoto', null)}
                              className="px-4 py-3 text-red-600 hover:text-red-700 font-medium"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                        {errors.passportPhoto && (
                          <p className="mt-2 text-sm text-red-600">{errors.passportPhoto}</p>
                        )}
                      </div>

                      {/* Payslip */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-blue-950">Recent Payslip</h3>
                            <p className="text-sm text-blue-600 mt-1">
                              Latest payslip (for income verification)
                            </p>
                          </div>
                          {formData.payslip && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Uploaded
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <label className="flex-1">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={(e) => handleFileUpload('payslip', e.target.files?.[0] || null)}
                              className="hidden"
                            />
                            <div className="cursor-pointer py-3 px-4 border-2 border-dashed border-blue-300 rounded-xl text-center text-blue-600 hover:text-blue-700 hover:border-blue-400 transition-all duration-300">
                              {formData.payslip ? formData.payslip.name : 'Click to upload payslip (optional)'}
                            </div>
                          </label>
                          {formData.payslip && (
                            <button
                              type="button"
                              onClick={() => handleInputChange('payslip', null)}
                              className="px-4 py-3 text-red-600 hover:text-red-700 font-medium"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>

                      {/* KRA PIN */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="font-bold text-blue-950">KRA PIN Certificate</h3>
                            <p className="text-sm text-blue-600 mt-1">
                              Copy of your KRA PIN certificate
                            </p>
                          </div>
                          {formData.kraPin && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Uploaded
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-4">
                          <label className="flex-1">
                            <input
                              type="file"
                              accept=".jpg,.jpeg,.png,.pdf"
                              onChange={(e) => handleFileUpload('kraPin', e.target.files?.[0] || null)}
                              className="hidden"
                            />
                            <div className="cursor-pointer py-3 px-4 border-2 border-dashed border-blue-300 rounded-xl text-center text-blue-600 hover:text-blue-700 hover:border-blue-400 transition-all duration-300">
                              {formData.kraPin ? formData.kraPin.name : 'Click to upload KRA PIN (optional)'}
                            </div>
                          </label>
                          {formData.kraPin && (
                            <button
                              type="button"
                              onClick={() => handleInputChange('kraPin', null)}
                              className="px-4 py-3 text-red-600 hover:text-red-700 font-medium"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Step 8: Review and Submit */}
                {currentStep === 8 && (
                  <motion.div
                    key="step8"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-blue-950 mb-6">Review & Submit</h2>
                    
                    <div className="space-y-8">
                      {/* Personal Information Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Personal Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-blue-600">Full Name</p>
                            <p className="font-medium text-blue-950">
                              {formData.firstName} {formData.lastName}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">National ID</p>
                            <p className="font-medium text-blue-950">{formData.nationalId}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Date of Birth</p>
                            <p className="font-medium text-blue-950">{formData.dateOfBirth}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Gender</p>
                            <p className="font-medium text-blue-950 capitalize">{formData.gender}</p>
                          </div>
                        </div>
                      </div>

                      {/* Contact Information Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-blue-600">Email</p>
                            <p className="font-medium text-blue-950">{formData.email}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Phone</p>
                            <p className="font-medium text-blue-950">{formData.phone}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Physical Address</p>
                            <p className="font-medium text-blue-950">{formData.physicalAddress}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">County</p>
                            <p className="font-medium text-blue-950 capitalize">{formData.county}</p>
                          </div>
                        </div>
                      </div>

                      {/* Employment Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Employment Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-blue-600">Employer</p>
                            <p className="font-medium text-blue-950">{formData.employerName}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Monthly Income</p>
                            <p className="font-medium text-blue-950">{formatCurrency(formData.monthlyIncome)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Job Title</p>
                            <p className="font-medium text-blue-950">{formData.jobTitle || 'Not specified'}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Date of Employment</p>
                            <p className="font-medium text-blue-950">{formData.dateOfEmployment || 'Not specified'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Bank Information Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Bank Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-blue-600">Bank Name</p>
                            <p className="font-medium text-blue-950">{formData.bankName}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Account Number</p>
                            <p className="font-medium text-blue-950">{formData.accountNumber}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Account Name</p>
                            <p className="font-medium text-blue-950">{formData.accountName || 'Not specified'}</p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">M-Pesa Number</p>
                            <p className="font-medium text-blue-950">{formData.mpesaNumber || 'Not provided'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Beneficiaries Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Beneficiaries</h3>
                        <div className="space-y-4">
                          {formData.beneficiaries.map((beneficiary, index) => (
                            <div key={index} className="flex justify-between items-center p-3 bg-white rounded-lg">
                              <div>
                                <p className="font-medium text-blue-950">{beneficiary.name || 'Not specified'}</p>
                                <p className="text-sm text-blue-600 capitalize">
                                  {beneficiary.relationship || 'Not specified'} • ID: {beneficiary.idNumber || 'Not provided'}
                                </p>
                              </div>
                              <div className="text-lg font-bold text-orange-600">
                                {beneficiary.percentage || '0'}%
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Investment Preferences Summary */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <h3 className="font-bold text-blue-950 mb-4">Investment Preferences</h3>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-blue-600">Monthly Contribution</p>
                            <p className="font-medium text-blue-950">
                              {formatCurrency(formData.contributionAmount)} per {formData.contributionFrequency}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Risk Appetite</p>
                            <p className="font-medium text-blue-950 capitalize">
                              {riskOptions.find(r => r.value === formData.riskAppetite)?.label || 'Not specified'}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-blue-600">Selected Funds</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                              {formData.investmentOptions.length > 0 ? (
                                formData.investmentOptions.map(optionId => {
                                  const option = investmentOptions.find(o => o.id === optionId);
                                  return option ? (
                                    <span key={optionId} className="px-3 py-1 bg-orange-100 text-orange-800 text-sm font-medium rounded-full">
                                      {option.name}
                                    </span>
                                  ) : null;
                                })
                              ) : (
                                <p className="text-blue-600">No funds selected</p>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Terms and Conditions */}
                      <div className="bg-blue-50 rounded-xl p-6">
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              id="agreeTerms"
                              checked={formData.agreeTerms}
                              onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                              className="mt-1 w-5 h-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                            />
                            <div>
                              <label htmlFor="agreeTerms" className="font-medium text-blue-950 cursor-pointer">
                                I agree to the Terms and Conditions *
                              </label>
                              <p className="text-sm text-blue-600 mt-1">
                                By checking this box, I confirm that all information provided is accurate and complete. 
                                I understand and agree to the terms of the retirement benefits scheme.
                              </p>
                              {errors.agreeTerms && (
                                <p className="mt-1 text-sm text-red-600">{errors.agreeTerms}</p>
                              )}
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              id="agreeMarketing"
                              checked={formData.agreeMarketing}
                              onChange={(e) => handleInputChange('agreeMarketing', e.target.checked)}
                              className="mt-1 w-5 h-5 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                            />
                            <div>
                              <label htmlFor="agreeMarketing" className="font-medium text-blue-950 cursor-pointer">
                                Marketing Communications (Optional)
                              </label>
                              <p className="text-sm text-blue-600 mt-1">
                                I agree to receive updates, newsletters, and promotional materials about our retirement scheme.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Final Note */}
                      <div className="p-4 bg-linear-to-r from-green-50 to-green-100 border border-green-200 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <div>
                            <p className="font-medium text-green-800">Almost done!</p>
                            <p className="text-sm text-green-700">
                              Review all information carefully before submitting. You will receive a confirmation email within 24 hours.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center pt-8 mt-8 border-t border-blue-200">
                <div>
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 py-3 rounded-xl border border-blue-300 text-blue-700 font-medium hover:bg-blue-50 transition-all duration-300"
                    >
                      ← Previous
                    </button>
                  )}
                </div>
                
                <div>
                  {currentStep < steps.length ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="px-8 py-3 rounded-xl bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
                    >
                      Continue →
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`px-8 py-3 rounded-xl font-medium transition-all duration-300 ${
                        isSubmitting
                          ? 'bg-linear-to-r from-gray-400 to-gray-500 text-white cursor-not-allowed'
                          : 'bg-linear-to-r from-orange-500 to-orange-600 text-white hover:from-orange-600 hover:to-orange-700'
                      }`}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        'Submit Application'
                      )}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-blue-600">
              Need help? Contact our support team at{' '}
              <a href="mailto:support@retirementscheme.com" className="text-blue-700 hover:text-blue-800 font-medium">
                support@retirementscheme.com
              </a>
            </p>
            <p className="text-sm text-blue-500 mt-2">
              Your information is secure and protected by our privacy policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberFormPage;