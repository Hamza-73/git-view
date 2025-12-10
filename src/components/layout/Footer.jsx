import React from "react";

export default function Footer() {
  return (
    <>
      <section>
        <footer className="border-t border-t-gray-900 text-white py-6">
          <div className="container mx-auto text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} Hamza-73. All rights reserved.
            </p>
            <p className="text-xs mt-2">
              Git View - Designed to help you shine.
            </p>
          </div>
        </footer>
      </section>
    </>
  );
}
