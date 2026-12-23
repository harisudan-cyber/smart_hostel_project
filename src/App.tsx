{renderViewContent()}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <QRScannerModal
        isOpen={isQrScannerOpen}
        onClose={() => setIsQrScannerOpen(false)}
        onScanSuccess={handleQrCodeScanned}
      />

      <NotificationDrawer
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notifications={notifications}
        onMarkAsRead={handleMarkNotificationRead}
      />

      <HostelAiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
      />

      <HomePassRequestForm
        isOpen={isApplyPassOpen}
        onClose={() => setIsApplyPassOpen(false)}
        student={currentStudent}
        onSubmitPass={handleCreatePass}
      />

      <ComplaintForm
        isOpen={isComplaintOpen}
        onClose={() => setIsComplaintOpen(false)}
        student={currentStudent}
        onSubmitComplaint={handleCreateComplaint}
      />
    </div>
  );
}