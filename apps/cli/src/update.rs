use crate::OutputFormat;

pub fn run(_format: OutputFormat) -> Result<(), String> {
    Err("capt does not update itself. Pull the latest source and rebuild.".to_string())
}
