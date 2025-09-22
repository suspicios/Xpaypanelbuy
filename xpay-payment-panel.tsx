import React, { useState, useEffect } from 'react';
import { Copy, Check, QrCode, Wallet, AlertCircle } from 'lucide-react';

const XPayPanel = () => {
  const [paymentAmount, setPaymentAmount] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [copied, setCopied] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('pending'); // pending, submitted, awaiting_approval, confirmed, approved
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes
  const [waitTimeLeft, setWaitTimeLeft] = useState(1800); // 30 minutes wait after submission
  const [submissionTime, setSubmissionTime] = useState(null);

  // Your wallet address from the image
  const walletAddress = "TMZsmxZhxJJjE9cytC4Yvtj4emo5Ybtpk";
  
  useEffect(() => {
    if (timeLeft > 0 && paymentStatus === 'pending') {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, paymentStatus]);

  useEffect(() => {
    if (waitTimeLeft > 0 && paymentStatus === 'submitted') {
      const timer = setTimeout(() => setWaitTimeLeft(waitTimeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [waitTimeLeft, paymentStatus]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const handlePaymentSubmit = () => {
    if (transactionId && customerEmail && paymentAmount) {
      setPaymentStatus('submitted');
      setSubmissionTime(new Date());
      setWaitTimeLeft(1800); // Reset 30 minute timer
      
      // Send confirmation email to admin
      sendConfirmationToAdmin();
    }
  };

  const sendConfirmationToAdmin = () => {
    // In real implementation, this would send an email to itspixelgamingclub@gmail.com
    // Email content would include payment details and ask for Y/N confirmation
    console.log('📧 Confirmation email sent to: itspixelgamingclub@gmail.com');
    console.log('Email Content: Please confirm payment - Reply "Y" to approve');
    console.log('Payment Details:', {
      amount: paymentAmount + ' USDT',
      customerEmail: customerEmail,
      transactionId: transactionId,
      walletAddress: walletAddress,
      submissionTime: new Date().toLocaleString(),
      network: 'Tron (TRC20)'
    });
  };

  const sendReceiptToCustomer = () => {
    // In real implementation, this would send receipt to customer email
    console.log('📧 Receipt sent to customer:', customerEmail);
    setPaymentStatus('approved');
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="text-6xl font-bold mb-2">X</div>
          <div className="text-lg tracking-wider opacity-80">支付 (XPay)</div>
        </div>

        {/* Payment Card */}
        <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-2xl">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">USDT Payment</h2>
            <p className="text-gray-400">Tron Network (TRC20)</p>
          </div>

          {paymentStatus === 'pending' && (
            <>
              {/* Amount Input */}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Payment Amount (USDT)</label>
                <input
                  type="number"
                  value={paymentAmount}
                  onChange={(e) => setPaymentAmount(e.target.value)}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>

              {/* Email Input */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Customer Email</label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>

              {paymentAmount && (
                <>
                  {/* QR Code Section */}
                  <div className="bg-white p-6 rounded-lg mb-4">
                    <div className="text-center mb-3">
                      <h3 className="text-sm font-semibold text-gray-800">Deposit USDT to Binance</h3>
                    </div>
                    <div className="w-48 h-48 mx-auto bg-white border border-gray-200 flex items-center justify-center">
                      {/* You need to replace this with your actual QR code image */}
                      <div className="text-center">
                        <div className="text-xs text-gray-600 mb-2">QR CODE PLACEHOLDER</div>
                        <div className="text-xs text-red-600 bg-red-50 p-2 rounded">
                          Replace this section with:<br/>
                          &lt;img src="your-qr-image.png" <br/>
                          className="w-40 h-40" /&gt;
                        </div>
                      </div>
                    </div>
                    <div className="text-center mt-3">
                      <p className="text-xs text-gray-600">Network: <span className="font-semibold">Tron (TRC20)</span></p>
                      <p className="text-xs text-gray-500">Amount: {paymentAmount} USDT</p>
                    </div>
                  </div>

                  {/* Wallet Address */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2 flex items-center">
                      <Wallet size={16} className="mr-2" />
                      Wallet Address
                    </label>
                    <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg p-3">
                      <span className="text-sm flex-1 break-all">{walletAddress}</span>
                      <button
                        onClick={() => copyToClipboard(walletAddress)}
                        className="ml-2 p-2 hover:bg-gray-700 rounded transition-colors"
                      >
                        {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                      </button>
                    </div>
                  </div>

                  {/* Timer */}
                  <div className="text-center mb-4">
                    <div className="text-sm text-gray-400 mb-1">Time remaining</div>
                    <div className="text-xl font-mono text-yellow-400">{formatTime(timeLeft)}</div>
                  </div>

                  {/* Transaction ID Input */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Transaction ID</label>
                    <input
                      type="text"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full p-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent"
                      placeholder="Paste your transaction hash"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    onClick={handlePaymentSubmit}
                    disabled={!transactionId || !customerEmail || !paymentAmount}
                    className="w-full bg-white text-black font-semibold py-3 rounded-lg hover:bg-gray-200 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
                  >
                    Submit Payment
                  </button>

                  {/* Warning */}
                  <div className="mt-4 p-3 bg-yellow-900/30 border border-yellow-600 rounded-lg flex items-start">
                    <AlertCircle size={16} className="text-yellow-400 mt-0.5 mr-2 flex-shrink-0" />
                    <div className="text-xs text-yellow-200">
                      <p>• Send exactly {paymentAmount} USDT to the address above</p>
                      <p>• Use Tron Network (TRC20) only</p>
                      <p>• Don't send NFTs to this address</p>
                      <p>• Payment expires in {formatTime(timeLeft)}</p>
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          {paymentStatus === 'submitted' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 border-4 border-yellow-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2 text-yellow-400">Payment Submitted!</h3>
              <p className="text-gray-400 mb-4">Your payment is being reviewed by our team.</p>
              
              <div className="bg-gray-800 p-4 rounded-lg mb-4 space-y-2">
                <div className="flex items-center justify-center space-x-2 text-yellow-300">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                  <p className="text-sm font-medium">Please wait {formatTime(waitTimeLeft)}</p>
                </div>
                <p className="text-xs text-gray-400">You will automatically receive your receipt via email once approved</p>
              </div>

              <div className="text-xs text-gray-500 space-y-2 bg-gray-800 p-3 rounded-lg">
                <p className="text-gray-300 font-medium mb-2">📋 Submission Details:</p>
                <p>💰 Amount: {paymentAmount} USDT</p>
                <p>📧 Receipt to: {customerEmail}</p>
                <p>🔗 TX ID: {transactionId.slice(0, 20)}...</p>
                <p>⏰ Submitted: {submissionTime?.toLocaleTimeString()}</p>
              </div>

              <div className="mt-4 p-3 bg-blue-900/30 border border-blue-600 rounded-lg">
                <p className="text-xs text-blue-200">
                  ℹ️ <strong>What happens next?</strong><br/>
                  Our team will verify your payment and you'll receive an email confirmation within 30 minutes. 
                  You can safely close this page.
                </p>
              </div>
            </div>
          )}

          {paymentStatus === 'processing' && (
            <div className="text-center py-8">
              <div className="animate-spin w-16 h-16 border-4 border-gray-600 border-t-white rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold mb-2">Verifying Payment</h3>
              <p className="text-gray-400">Please wait while we confirm your transaction...</p>
            </div>
          )}

          {paymentStatus === 'approved' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                <Check size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-green-400">Payment Approved! ✅</h3>
              
              <div className="bg-green-900/30 border border-green-600 p-4 rounded-lg mb-4">
                <p className="text-green-200 font-medium mb-2">🎉 All Done!</p>
                <p className="text-sm text-green-300">Your receipt has been sent to:</p>
                <p className="text-green-100 font-mono text-sm">{customerEmail}</p>
              </div>

              <div className="text-xs text-gray-400 space-y-1 bg-gray-800 p-3 rounded-lg mb-4">
                <p className="text-gray-300 font-medium mb-1">📄 Transaction Summary:</p>
                <p>💰 {paymentAmount} USDT (TRC20)</p>
                <p>🔗 {transactionId.slice(0, 30)}...</p>
                <p>✅ Approved: {new Date().toLocaleString()}</p>
              </div>

              <div className="bg-blue-900/30 border border-blue-600 p-3 rounded-lg">
                <p className="text-xs text-blue-200">
                  📱 <strong>You can now close this page</strong><br/>
                  Check your email for the receipt and transaction details.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-gray-500 text-sm">
          <p>Powered by XPay • Secure USDT Payments</p>
        </div>
      </div>
    </div>
  );
};

export default XPayPanel;