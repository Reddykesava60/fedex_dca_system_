import pandas as pd
import numpy as np
import random

def generate_synthetic_data(num_samples=1000):
    """
    Generate comprehensive synthetic debt collection data with detailed recovery likelihood logic.
    Enhanced version from fedex_dca_system with better scoring algorithm.
    """
    np.random.seed(42)
    
    # Generate base data
    data = {
        'case_id': [f'C{i:04d}' for i in range(1, num_samples+1)],
        'amount_owed': np.random.randint(100, 50000, num_samples),
        'days_overdue': np.random.randint(10, 365, num_samples),
        'customer_type': np.random.choice(['Enterprise', 'SMB', 'Individual'], num_samples, p=[0.2, 0.5, 0.3]),
        'payment_history': np.random.choice(['Excellent', 'Good', 'Fair', 'Poor'], num_samples, p=[0.1, 0.3, 0.4, 0.2]),
        'contact_attempts': np.random.randint(0, 10, num_samples),
        'region': np.random.choice(['North', 'South', 'East', 'West'], num_samples)
    }
    
    df = pd.DataFrame(data)
    
    # Calculate Recovery Likelihood using comprehensive scoring logic
    def calculate_recovery_likelihood(row):
        """
        Calculate recovery likelihood based on multiple factors with weighted scoring.
        Score ranges: High (≥40), Medium (≥10), Low (<10)
        """
        score = 0
        
        # Amount factor: Smaller amounts are easier to recover
        if row['amount_owed'] < 1000: 
            score += 20
        elif row['amount_owed'] < 5000: 
            score += 10
        elif row['amount_owed'] > 20000: 
            score -= 10
        
        # Days Overdue factor: Recent cases have higher recovery probability
        if row['days_overdue'] < 30: 
            score += 30
        elif row['days_overdue'] < 60: 
            score += 20
        elif row['days_overdue'] > 120: 
            score -= 20
        elif row['days_overdue'] > 180: 
            score -= 30
        
        # Payment History factor: Past behavior predicts future behavior
        if row['payment_history'] == 'Excellent': 
            score += 30
        elif row['payment_history'] == 'Good': 
            score += 10
        elif row['payment_history'] == 'Poor': 
            score -= 20
        
        # Contact attempts factor: Too many attempts indicate difficulty
        if row['contact_attempts'] > 5: 
            score -= 10  # Customer may be annoyed or unreachable
        
        # Determine final classification
        if score >= 40: 
            return 'High'
        elif score >= 10: 
            return 'Medium'
        else: 
            return 'Low'

    df['recovery_likelihood'] = df.apply(calculate_recovery_likelihood, axis=1)
    
    # Also generate binary recovered field for ML training compatibility
    # Map likelihood to probability: High=0.8, Medium=0.5, Low=0.2
    likelihood_to_prob = {'High': 0.8, 'Medium': 0.5, 'Low': 0.2}
    df['recovered'] = df['recovery_likelihood'].map(likelihood_to_prob)
    df['recovered'] = (df['recovered'] > np.random.random(num_samples)).astype(int)
    
    return df

if __name__ == "__main__":
    df = generate_synthetic_data(1000)
    df.to_csv('training_data.csv', index=False)
    print(f"✅ Synthetic data generated: training_data.csv ({len(df)} records)")
    print(f"\nRecovery Likelihood Distribution:")
    print(df['recovery_likelihood'].value_counts())
    print(f"\nSample data:")
    print(df.head())
