pub mod commands;

pub use commands::*;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .invoke_handler(tauri::generate_handler![
            commands::discover_installed_apps,
            commands::launch_application,
            commands::execute_system_command,
            commands::execute_terminal_command,
            commands::open_file_or_folder
        ])
        .run(tauri::generate_context!())
        .expect("error while running quickkey tauri application");
}
