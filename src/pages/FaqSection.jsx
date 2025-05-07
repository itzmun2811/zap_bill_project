import React from 'react';

const FaqSection = () => {
    return (
        <div>
            <div className='bg-base-300 shadow w-11/12 mx-auto mt-8 mb-8'>
            <h1 className='font-title font-semibold
text-3xl text-center pb-2 pt-2'>Frequently Asked Questions</h1>
            </div>
 <div className='mb-12 pb-12 w-11/12 mx-auto'>

 <div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">What is a Bill Management System and how does it work?</div>
  <div className="collapse-content text-sm">
  Our Bill Management System helps you track, organize, and pay your bills 
  on time. You can add multiple accounts, set reminders,
   view payment history, and manage everything from one dashboard.
    </div>
</div>
<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">How do I create an account?</div>
  <div className="collapse-content text-sm">Click the "Sign Up" button in the top right corner and follow the registration process.</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">Is my financial and personal data safe?</div>
  <div className="collapse-content text-sm">
  Yes, your security is our top priority.
   We use industry-standard encryption and secure servers to 
   protect your data. We do not share your information with 
   third parties without your consent.
</div>
</div>
<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">I forgot my password. What should I do?</div>
  <div className="collapse-content text-sm">Click on "Forgot Password" on the login page and follow the instructions sent to your email.</div>
</div>
<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">How do I update my profile information?</div>
  <div className="collapse-content text-sm">Go to "My Account" settings and select "Edit Profile" to make changes.</div>
</div>

<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox"name="my-accordion-2" />
  <div className="collapse-title font-semibold">
  Will I get reminders before my bill is due?</div>
  <div className="collapse-content text-sm">Yes! You all receive automated reminders via email or in-app notifications before each due date, 
    so you never miss a payment again.</div>
</div>
<div className="collapse collapse-arrow bg-base-100 border border-base-300">
  <input type="checkbox" name="my-accordion-2" />
  <div className="collapse-title font-semibold">
  Is there a free plan or trial available?
  </div>
  <div className="collapse-content text-sm">Yes, we offer a free basic plan that allows you to manage a limited
     number of bills. You can upgrade anytime to unlock premium features like advanced analytics and unlimited bill tracking.</div>
</div>

    </div> 



        </div>
    );
};

export default FaqSection;