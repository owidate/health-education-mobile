package com.example.meds

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import java.time.LocalDate

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val store = getSharedPreferences("meds", MODE_PRIVATE)
        setContent {
            MaterialTheme {
                var meds by remember { mutableStateOf(store.getStringSet("names", emptySet())!!.toSet()) }
                var name by remember { mutableStateOf("") }
                val key = "taken-${LocalDate.now()}"
                var taken by remember { mutableStateOf(store.getStringSet(key, emptySet())!!.toSet()) }
                Column(Modifier.safeDrawingPadding().padding(16.dp)) {
                    Text("Today's medicines", style = MaterialTheme.typography.headlineSmall)
                    OutlinedTextField(name, { name = it }, label = { Text("Medicine and time") })
                    Button(onClick = {
                        if (name.isNotBlank()) {
                            meds = meds + name.trim()
                            store.edit().putStringSet("names", meds).apply()
                            name = ""
                        }
                    }) { Text("Add") }
                    LazyColumn {
                        items(meds.sorted()) { med ->
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Checkbox(med in taken, { on ->
                                    taken = if (on) taken + med else taken - med
                                    store.edit().putStringSet(key, taken).apply()
                                })
                                Text(med)
                            }
                        }
                    }
                }
            }
        }
    }
}
