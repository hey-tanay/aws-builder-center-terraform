variable "aws_region" {
  description = "AWS region for the S3 bucket."
  type        = string
  default     = "us-east-1"
}

variable "project_name" {
  description = "Short lowercase name used as a prefix for all resources."
  type        = string
  default     = "builder-center-showcase"

  validation {
    condition     = can(regex("^[a-z0-9-]{3,40}$", var.project_name))
    error_message = "project_name must be 3-40 characters: lowercase letters, numbers and hyphens only."
  }
}

variable "environment" {
  description = "Deployment environment (for example dev or prod)."
  type        = string
  default     = "prod"
}

variable "tags" {
  description = "Extra tags applied to every resource."
  type        = map(string)
  default     = {}
}
