
variable "project_name" {
  description = "Name used to identify project resources"
  type        = string
  default     = "dansowaa-auth"
}

variable "environment" {
  description = "Deployment environment"
  type        = string
  default     = "production"
}

variable "aws_region" {
  description = "AWS deployment region"
  type        = string
  default     = "us-east-1"
}
