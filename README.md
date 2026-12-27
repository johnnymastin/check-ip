check-ip 
========
[![Known Vulnerabilities](https://snyk.io/test/github/johnnymastin/check-ip/badge.svg)](https://snyk.io/test/github/johnnymastin/check-ip)

A simple module that will take an IP address as input and perform the following:
 - Validate the IP address for proper format and number range
 - Reject any octet with a leading zero (such as `012`), which some systems read as octal
 - Return a tested ("boiled") IP address
 - Indicate if the IP address is part of the bogons list (https://en.wikipedia.org/wiki/Bogon_filtering)
 - Indicate if the IP address is part of the multicast IP range (https://en.wikipedia.org/wiki/IP_multicast)
 - Indicate if the IP address is an Automatic Private IP Address aka APIPA (http://www.webopedia.com/TERM/A/APIPA.html)
 - Indicate if the IP address is an RFC1918 IP address aka private IP address (https://tools.ietf.org/html/rfc1918)
 - Indicate if the IP address is a public IP address (a valid IP address that is not on the bogons list)


Install
=======
`npm install check-ip`

Usage
=====
Import the module and give it the IP address to be tested as a parameter:
```javascript
var checkIp = require('check-ip');

checkIp('8.8.8.8');
```
check-ip will return an object similar to the following:
```javascript
{ originalIp: '8.8.8.8',
  boiledIp: '8.8.8.8',
  isValid: true,
  isBogon: false,
  isApipa: false,
  isMulticast: false,
  isRfc1918: false,
  isPublicIp: true }
  ```

You can use any of the properties of the returned object in your code to test for specific use cases.


Methods
=======
- None

Examples
========
Working example of an IP address being tested as a valid public IP address (copy this first code snippet, save in a file and use for testing):
```javascript
var checkIp = require('check-ip');
var ipAddress = '8.8.8.8';

var response = checkIp(ipAddress);
if (response.isValid && response.isPublicIp) {
  console.log("IP address " + response.boiledIp + " is a valid public IP.");
}
```
`isPublicIp` is `true` when `isValid` is `true` and `isBogon` is `false`, and `false` otherwise. The bogons list is a fixed copy of Team Cymru's aggregated bogon list (https://team-cymru.org/Services/Bogons/bogon-bn-agg.txt): 0.0.0.0/8, 10.0.0.0/8, 100.64.0.0/10, 127.0.0.0/8, 169.254.0.0/16, 172.16.0.0/12, 192.0.0.0/24, 192.0.2.0/24, 192.168.0.0/16, 198.18.0.0/15, 198.51.100.0/24, 203.0.113.0/24 and 224.0.0.0/3.

So `isPublicIp` is `false` for every bogon, not just for RFC1918 IP addresses. For example, 100.100.1.1 is not an RFC1918 IP address, but it is in 100.64.0.0/10, the shared address space that ISPs use inside their own networks for carrier-grade NAT (https://www.rfc-editor.org/rfc/rfc6598.html), so `isBogon` is `true` and `isPublicIp` is `false`.

To check only that an IP address is valid and not an RFC1918 IP address, test `isValid && !isRfc1918` (`isRfc1918` is also `false` when the IP address is not valid, so `isValid` is needed). That is not a test for a public IP address: it is also `true` for every bogon that is not an RFC1918 IP address, including 0.0.0.0, 127.0.0.1 and cloud metadata addresses such as 169.254.169.254 and 100.100.100.200, so don't use it to decide whether it is safe to connect to an IP address. check-ip has no flag of its own for 100.64.0.0/10, so it gives 100.100.1.1 the same flags as 127.0.0.1.

Example of testing an IP address to make sure it is valid and then using the boiled IP in your code:
```javascript
var checkIp = require('check-ip');
    
// IP address determined to be from a previously defined arguments array elsewhere.
var ip = arg[2];

var response = checkIp(ip);
if (!response.isValid) {
  console.log("Please enter a different IP address.  That one is not valid.");
} else {
  console.log("IP address " + response.boiledIp + " as a valid IP address.");

  // More code goes here to use response.boiledIp in your code.
  {...}

}
```

 Here is example output for an IP address with a leading zero in the second octet. It is not valid, because some systems read a leading zero as octal (on Linux, `10.020.30.40` is used as 10.16.30.40):
```javascript
{ originalIp: '10.020.30.40',
  boiledIp: false,
  isValid: false,
  isBogon: false,
  isApipa: false,
  isMulticast: false,
  isRfc1918: false,
  isPublicIp: false }
```
Testing
=======
Run automated tests for Node.js:
```
npm run test
```