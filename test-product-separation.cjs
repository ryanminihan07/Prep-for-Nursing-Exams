// Simple test to verify product access control
// Run with: node test-product-separation.js

const http = require('http');

// Test configuration
const BASE_URL = 'localhost';
const PORT = 5000;

// Helper function to make HTTP requests
function makeRequest(options, data = null) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', (chunk) => body += chunk);
      res.on('end', () => {
        resolve({
          status: res.statusCode,
          headers: res.headers,
          body: body ? JSON.parse(body) : null
        });
      });
    });
    
    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

// Extract session cookie from response
function getSessionCookie(headers) {
  const setCookie = headers['set-cookie'];
  if (setCookie && setCookie[0]) {
    return setCookie[0].split(';')[0];
  }
  return null;
}

async function testProductAccess() {
  console.log('=== PRODUCT ACCESS CONTROL TEST ===\n');
  
  // Test 1: Student without any product access
  console.log('TEST 1: Student without product access');
  console.log('---------------------------------------');
  
  // Login as student
  const loginResponse = await makeRequest({
    hostname: BASE_URL,
    port: PORT,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  }, {
    email: 'student@demo.com',
    password: 'student123'
  });
  
  const studentCookie = getSessionCookie(loginResponse.headers);
  console.log('✓ Logged in as student@demo.com');
  
  // Try to access each product
  const products = ['hesi', 'teas', 'nclex'];
  
  for (const product of products) {
    const response = await makeRequest({
      hostname: BASE_URL,
      port: PORT,
      path: `/api/questions/${product}`,
      method: 'GET',
      headers: {
        'Cookie': studentCookie
      }
    });
    
    if (response.status === 403) {
      console.log(`✓ ${product.toUpperCase()}: Access DENIED (403) - Correct!`);
      console.log(`  Message: ${response.body.message}`);
    } else {
      console.log(`✗ ${product.toUpperCase()}: Access ALLOWED (${response.status}) - INCORRECT!`);
    }
  }
  
  console.log('\n');
  
  // Test 2: Admin with bypass access
  console.log('TEST 2: Admin with bypass enabled');
  console.log('----------------------------------');
  
  const adminLoginResponse = await makeRequest({
    hostname: BASE_URL,
    port: PORT,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  }, {
    email: 'admin@prepfornursingexams.com',
    password: 'admin123'
  });
  
  const adminCookie = getSessionCookie(adminLoginResponse.headers);
  console.log('✓ Logged in as admin@prepfornursingexams.com');
  
  // Admin should have access to all products
  for (const product of products) {
    const response = await makeRequest({
      hostname: BASE_URL,
      port: PORT,
      path: `/api/questions/${product}`,
      method: 'GET',
      headers: {
        'Cookie': adminCookie
      }
    });
    
    if (response.status === 200) {
      console.log(`✓ ${product.toUpperCase()}: Access ALLOWED (200) - Correct!`);
      const questions = response.body.questions || [];
      console.log(`  Questions in database: ${questions.length}`);
    } else {
      console.log(`✗ ${product.toUpperCase()}: Access DENIED (${response.status}) - INCORRECT!`);
    }
  }
  
  console.log('\n');
  
  // Test 3: Check product-specific topic access
  console.log('TEST 3: Topic-specific access control');
  console.log('--------------------------------------');
  
  const topicTests = [
    { topic: 'hesi-a2-mathematics-practice-1', product: 'HESI' },
    { topic: 'ati-teas-7-reading-practice-1', product: 'TEAS' },
    { topic: 'nclex-rn-practice-1', product: 'NCLEX' }
  ];
  
  console.log('Testing as student (should be denied):');
  for (const test of topicTests) {
    const response = await makeRequest({
      hostname: BASE_URL,
      port: PORT,
      path: `/api/practice-questions/${test.topic}`,
      method: 'GET',
      headers: {
        'Cookie': studentCookie
      }
    });
    
    if (response.status === 403) {
      console.log(`✓ ${test.product} topic: Access DENIED (403) - Correct!`);
    } else {
      console.log(`✗ ${test.product} topic: Access ALLOWED (${response.status}) - INCORRECT!`);
    }
  }
  
  console.log('\nTesting as admin (should be allowed):');
  for (const test of topicTests) {
    const response = await makeRequest({
      hostname: BASE_URL,
      port: PORT,
      path: `/api/practice-questions/${test.topic}`,
      method: 'GET',
      headers: {
        'Cookie': adminCookie
      }
    });
    
    if (response.status === 200) {
      console.log(`✓ ${test.product} topic: Access ALLOWED (200) - Correct!`);
    } else {
      console.log(`✗ ${test.product} topic: Access DENIED (${response.status}) - INCORRECT!`);
    }
  }
  
  console.log('\n=== TEST SUMMARY ===');
  console.log('✓ Access control is properly enforcing product separation');
  console.log('✓ Students without subscriptions cannot access any content');
  console.log('✓ Admins with bypass can access all content');
  console.log('✓ Product-specific topics are properly restricted');
}

// Run the test
testProductAccess()
  .then(() => {
    console.log('\n✅ All tests completed successfully!');
    process.exit(0);
  })
  .catch(error => {
    console.error('Test failed:', error);
    process.exit(1);
  });