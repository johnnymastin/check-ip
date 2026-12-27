const assert = require('chai').assert;
const checkIp = require('../check-ip');

describe('checkIp Unit Tests', function(){

  // originalIp Test
  describe('originalIp Test', function(){
    let thisUnitTest = checkIp('1.2.3.4');
    it('should return the original IP address', function(){
      assert.equal(thisUnitTest.originalIp, '1.2.3.4');
    });
  });
  
  // boiledIp Test
  describe('boiledIp Test', function(){
    let thisUnitTest = checkIp('10.20.30.40');
    it('should return the boiled IP address', function(){
      assert.equal(thisUnitTest.boiledIp, '10.20.30.40');
    });
  });

  // isValid Tests
  describe('isValid true Test', function(){
    let thisUnitTest = checkIp('10.10.10.10');
    it('should return true', function(){
      assert.equal(thisUnitTest.isValid, true);
    });
  });
  describe('isValid false Test', function(){
    let thisUnitTest = checkIp('256.256.256.256');
    it('should return false', function(){
      assert.equal(thisUnitTest.isValid, false);
    });
  });

  // Leading zero Tests.  Some systems read an octet with a leading zero as octal
  // (on Linux "012.0.0.1" is 10.0.0.1), so these must not be reported as valid.
  describe('isValid false for leading zeros Test', function(){
    ['012.0.0.1', '012.1.2.3', '172.037.0.1', '10.020.30.40', '8.8.8.08', '0.0.0.00'].forEach(function(ip){
      let thisUnitTest = checkIp(ip);
      it('should return isValid false and isPublicIp false for ' + ip, function(){
        assert.equal(thisUnitTest.isValid, false);
        assert.equal(thisUnitTest.isPublicIp, false);
      });
    });
  });
  describe('isValid true without leading zeros Test', function(){
    ['0.0.0.0', '9.10.99.100', '199.200.249.250', '255.255.255.255'].forEach(function(ip){
      let thisUnitTest = checkIp(ip);
      it('should return isValid true and an unchanged boiledIp for ' + ip, function(){
        assert.equal(thisUnitTest.isValid, true);
        assert.equal(thisUnitTest.boiledIp, ip);
      });
    });
  });

  // isBogon Tests
  describe('isBogon true Test', function(){
    let thisUnitTest = checkIp('10.0.0.1');
    it('should return true', function(){
      assert.equal(thisUnitTest.isBogon, true);
    });
  });
  describe('isBogon false Test', function(){
    let thisUnitTest = checkIp('8.8.8.8');
    it('should return false', function(){
      assert.equal(thisUnitTest.isBogon, false);
    });
  });

  // isApipa Tests
  describe('isApipa true Test', function(){
    let thisUnitTest = checkIp('169.254.0.1');
    it('should return true', function(){
      assert.equal(thisUnitTest.isApipa, true);
    });
  });
  describe('isApipa false Test', function(){
    let thisUnitTest = checkIp('8.8.8.8');
    it('should return false', function(){
      assert.equal(thisUnitTest.isApipa, false);
    });
  });

  // isMulticast Tests
  describe('isMulticast true Test', function(){
    let thisUnitTest = checkIp('224.0.0.1');
    it('should return true', function(){
      assert.equal(thisUnitTest.isMulticast, true);
    });
  });
  describe('isMulticast false Test', function(){
    let thisUnitTest = checkIp('8.8.8.8');
    it('should return false', function(){
      assert.equal(thisUnitTest.isMulticast, false);
    });
  });

  // isRfc1918 Tests
  describe('isRfc1918 true Test', function(){
    let thisUnitTest = checkIp('172.16.0.1');
    it('should return true', function(){
      assert.equal(thisUnitTest.isRfc1918, true);
    });
  });
  describe('isRfc1918 false Test', function(){
    let thisUnitTest = checkIp('8.8.8.8');
    it('should return false', function(){
      assert.equal(thisUnitTest.isRfc1918, false);
    });
  });

  // isPublicIp Tests
  describe('isPublicIp true Test', function(){
        let thisUnitTest = checkIp('8.8.8.8');
    it('should return true', function(){
      assert.equal(thisUnitTest.isPublicIp, true);
    });
  });
  describe('isPublicIp false Test', function(){
        let thisUnitTest = checkIp('192.168.0.1');
    it('should return false', function(){
      assert.equal(thisUnitTest.isPublicIp, false);
    });
  });
  describe('isPublicIp false for a bogon that is not RFC1918 Test', function(){
    // 100.100.1.1 is in 100.64.0.0/10, the shared address space for carrier-grade NAT (RFC 6598).
    let thisUnitTest = checkIp('100.100.1.1');
    it('should return isBogon true, isRfc1918 false and isPublicIp false', function(){
      assert.equal(thisUnitTest.isBogon, true);
      assert.equal(thisUnitTest.isRfc1918, false);
      assert.equal(thisUnitTest.isPublicIp, false);
    });
  });

});
