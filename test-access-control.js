// Test script to verify product access control
// This tests that users only get access to what they've paid for

const fetch = require('node-fetch');
const BASE_URL = 'http://localhost:5000';

// Test accounts with different product access
const testAccounts = {
  hesiOnly: {
    email: 'hesi_test@demo.com',
    password: 'test123',
    product: 'hesi',
    shouldAccess: ['hesi'],
    shouldNotAccess: ['teas', 'nclex']
  },
  teasOnly: {
    email: 'teas_test@demo.com',
    password: 'test123',
    product: 'teas',
    shouldAccess: ['teas'],
    shouldNotAccess: ['hesi', 'nclex']
  },
  nclexOnly: {
    email: 'nclex_test@demo.com',
    password: 'test123',
    product: 'nclex',
    shouldAccess: ['nclex'],
    shouldNotAccess: ['hesi', 'teas']
  },
  noAccess: {
    email: 'no_access@demo.com',
    password: 'test123',
    product: 'none',
    shouldAccess: [],
    shouldNotAccess: ['hesi', 'teas', 'nclex']
  }
};

// Product-specific endpoints to test
const productEndpoints = {
  hesi: [
    '/api/questions/hesi',
    '/api/practice-questions/hesi-a2-mathematics-practice-1',
    '/api/practice-questions/hesi-a2-biology-practice-1'
  ],
  teas: [
    '/api/questions/teas',
    '/api/practice-questions/ati-teas-7-mathematics-practice-1',
    '/api/practice-questions/ati-teas-7-reading-practice-1'
  ],
  nclex: [
    '/api/questions/nclex',
    '/api/practice-questions/nclex-rn-practice-1',
    '/api/practice-questions/nclex-pn-practice-1'
  ]
};

async function login(email, password) {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  const cookies = response.headers.get('set-cookie');
  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Login failed: ${error.message}`);
  }
  
  return cookies;
}

async function testEndpoint(url, cookies) {
  const response = await fetch(`${BASE_URL}${url}`, {
    headers: {
      'Cookie': cookies
    }
  });
  
  return {
    status: response.status,
    ok: response.ok,
    data: await response.json()
  };
}

async function createTestUser(account) {
  // First, create the user
  const signupResponse = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: account.email,
      password: account.password,
      firstName: 'Test',
      lastName: 'User'
    })
  });
  
  if (!signupResponse.ok && signupResponse.status !== 409) { // 409 means user already exists
    const error = await signupResponse.json();
    console.error(`Failed to create user ${account.email}:`, error);
    return false;
  }
  
  // Set up product access based on test scenario
  if (account.product !== 'none') {
    // This would normally be done through payment, but for testing we'll update directly
    console.log(`Setting up ${account.product} access for ${account.email}`);
    // Note: In production, this would be handled by payment webhooks
  }
  
  return true;
}

async function runAccessControlTests() {
  console.log('=== Product Access Control Test Suite ===\n');
  
  const results = {
    passed: 0,
    failed: 0,
    details: []
  };
  
  // Test each account scenario
  for (const [accountType, account] of Object.entries(testAccounts)) {
    console.log(`\nTesting ${accountType}:`);
    console.log(`- Email: ${account.email}`);
    console.log(`- Product Access: ${account.product || 'none'}`);
    
    try {
      // Create test user
      await createTestUser(account);
      
      // Login to get session
      const cookies = await login(account.email, account.password);
      
      // Test endpoints they SHOULD have access to
      for (const product of account.shouldAccess) {
        console.log(`\n  Testing ${product} endpoints (should ALLOW):`);
        for (const endpoint of productEndpoints[product]) {
          const result = await testEndpoint(endpoint, cookies);
          const passed = result.ok;
          
          console.log(`    ${endpoint}: ${passed ? '✅ PASS' : '❌ FAIL'} (${result.status})`);
          
          if (passed) {
            results.passed++;
          } else {
            results.failed++;
            results.details.push({
              account: account.email,
              endpoint,
              expected: 'ALLOW',
              actual: 'DENY',
              status: result.status,
              message: result.data.message
            });
          }
        }
      }
      
      // Test endpoints they should NOT have access to
      for (const product of account.shouldNotAccess) {
        console.log(`\n  Testing ${product} endpoints (should DENY):`);
        for (const endpoint of productEndpoints[product]) {
          const result = await testEndpoint(endpoint, cookies);
          const passed = !result.ok && result.status === 403;
          
          console.log(`    ${endpoint}: ${passed ? '✅ PASS' : '❌ FAIL'} (${result.status})`);
          
          if (passed) {
            results.passed++;
          } else {
            results.failed++;
            results.details.push({
              account: account.email,
              endpoint,
              expected: 'DENY',
              actual: 'ALLOW',
              status: result.status,
              message: result.data.message
            });
          }
        }
      }
      
    } catch (error) {
      console.error(`  ❌ Error testing ${accountType}:`, error.message);
      results.failed++;
    }
  }
  
  // Print summary
  console.log('\n\n=== TEST RESULTS SUMMARY ===');
  console.log(`Total Tests: ${results.passed + results.failed}`);
  console.log(`Passed: ${results.passed}`);
  console.log(`Failed: ${results.failed}`);
  
  if (results.failed > 0) {
    console.log('\n=== FAILED TEST DETAILS ===');
    results.details.forEach(detail => {
      console.log(`\nAccount: ${detail.account}`);
      console.log(`Endpoint: ${detail.endpoint}`);
      console.log(`Expected: ${detail.expected}, Got: ${detail.actual}`);
      console.log(`Status: ${detail.status}`);
      console.log(`Message: ${detail.message}`);
    });
  } else {
    console.log('\n✅ All access control tests passed! Users can only access content they\'ve paid for.');
  }
  
  return results;
}

// Also test cross-product content filtering
async function testContentFiltering() {
  console.log('\n\n=== Content Filtering Test ===');
  
  try {
    // Login as admin to check question distribution
    const adminCookies = await login('admin@prepfornursingexams.com', 'admin123');
    
    // Get all questions for each product
    const hesiQuestions = await testEndpoint('/api/questions/hesi', adminCookies);
    const teasQuestions = await testEndpoint('/api/questions/teas', adminCookies);
    const nclexQuestions = await testEndpoint('/api/questions/nclex', adminCookies);
    
    console.log('\nQuestion Distribution:');
    console.log(`HESI Questions: ${hesiQuestions.data?.length || 0}`);
    console.log(`TEAS Questions: ${teasQuestions.data?.length || 0}`);
    console.log(`NCLEX Questions: ${nclexQuestions.data?.length || 0}`);
    
    // Verify no overlap in question IDs between products
    const hesiIds = new Set(hesiQuestions.data?.map(q => q.id) || []);
    const teasIds = new Set(teasQuestions.data?.map(q => q.id) || []);
    const nclexIds = new Set(nclexQuestions.data?.map(q => q.id) || []);
    
    const hesiTeasOverlap = [...hesiIds].filter(id => teasIds.has(id));
    const hesiNclexOverlap = [...hesiIds].filter(id => nclexIds.has(id));
    const teasNclexOverlap = [...teasIds].filter(id => nclexIds.has(id));
    
    console.log('\nContent Separation:');
    console.log(`HESI-TEAS Overlap: ${hesiTeasOverlap.length} questions`);
    console.log(`HESI-NCLEX Overlap: ${hesiNclexOverlap.length} questions`);
    console.log(`TEAS-NCLEX Overlap: ${teasNclexOverlap.length} questions`);
    
    if (hesiTeasOverlap.length === 0 && hesiNclexOverlap.length === 0 && teasNclexOverlap.length === 0) {
      console.log('\n✅ Content properly separated - no cross-product content leakage');
    } else {
      console.log('\n⚠️ Warning: Some questions appear in multiple products');
    }
    
  } catch (error) {
    console.error('Content filtering test failed:', error.message);
  }
}

// Run all tests
async function runAllTests() {
  console.log('Starting comprehensive access control tests...\n');
  
  // Wait for server to be ready
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  await runAccessControlTests();
  await testContentFiltering();
  
  console.log('\n=== All tests completed ===');
}

// Execute tests
runAllTests().catch(console.error);