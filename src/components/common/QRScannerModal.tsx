alt={student.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-slate-800 group-hover:ring-[#C5A059]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white group-hover:text-[#C5A059] truncate">
                        {student.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        Reg: {student.registerNumber} • Room {student.roomNumber}
                      </p>
                      <p className="text-[10px] text-[#C5A059] font-mono mt-0.5">
                        QR: {student.qrCode}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-slate-800 bg-slate-950 flex items-center justify-between text-xs">
          <span className="text-[#8E9299] font-mono">Scanner Engine: KAHE University QR v2.4</span>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
          >
            Close Scanner
          </button>
        </div>
      </div>
    </div>
  );
};
