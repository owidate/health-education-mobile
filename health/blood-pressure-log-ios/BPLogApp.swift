import SwiftUI

struct Reading: Codable, Identifiable {
    var id = UUID()
    var date = Date()
    let systolic: Int
    let diastolic: Int
}

@main
struct BPLogApp: App {
    var body: some Scene { WindowGroup { ContentView() } }
}

struct ContentView: View {
    @AppStorage("readings") private var saved = Data()
    @State private var systolic = ""
    @State private var diastolic = ""

    private var readings: [Reading] {
        (try? JSONDecoder().decode([Reading].self, from: saved)) ?? []
    }

    var body: some View {
        NavigationStack {
            List {
                Section("New reading") {
                    TextField("Systolic", text: $systolic).keyboardType(.numberPad)
                    TextField("Diastolic", text: $diastolic).keyboardType(.numberPad)
                    Button("Save") {
                        guard let s = Int(systolic), let d = Int(diastolic), s > 0, d > 0 else { return }
                        saved = (try? JSONEncoder().encode([Reading(systolic: s, diastolic: d)] + readings)) ?? saved
                        systolic = ""
                        diastolic = ""
                    }
                }
                Section("History") {
                    ForEach(readings) { r in
                        LabeledContent("\(r.systolic)/\(r.diastolic)",
                                       value: r.date.formatted(date: .abbreviated, time: .shortened))
                    }
                }
            }
            .navigationTitle("BP Log")
        }
    }
}
