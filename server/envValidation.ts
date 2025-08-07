// Environment variable validation for deployment
export function validateRequiredEnvVars() {
  const requiredVars = [
    'DATABASE_URL',
    'SESSION_SECRET',
    'REPL_ID',
    'REPLIT_DOMAINS'
  ];

  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    const errorMessage = `Missing required environment variables: ${missingVars.join(', ')}`;
    console.error('❌ Environment Validation Error:', errorMessage);
    
    // Log helpful instructions for each missing variable
    missingVars.forEach(varName => {
      switch (varName) {
        case 'REPL_ID':
          console.error(`🔧 ${varName}: This should be automatically set by Replit. Check your deployment configuration.`);
          break;
        case 'REPLIT_DOMAINS':
          console.error(`🔧 ${varName}: Set this to your deployment domain(s), comma-separated.`);
          break;
        case 'SESSION_SECRET':
          console.error(`🔧 ${varName}: Generate a secure random string for session encryption.`);
          break;
        case 'DATABASE_URL':
          console.error(`🔧 ${varName}: PostgreSQL connection string from your database provider.`);
          break;
        default:
          console.error(`🔧 ${varName}: Required for application functionality.`);
      }
    });
    
    throw new Error(errorMessage);
  }
  
  console.log('✅ All required environment variables are present');
  return true;
}

// Validate optional but recommended environment variables
export function validateOptionalEnvVars() {
  const warnings = [];
  
  if (!process.env.ISSUER_URL) {
    warnings.push('ISSUER_URL: Will default to https://replit.com/oidc');
  }
  
  if (warnings.length > 0) {
    console.warn('⚠️ Optional environment variables not set:');
    warnings.forEach(warning => console.warn(`  - ${warning}`));
  }
}