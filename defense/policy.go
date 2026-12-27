// Package defense holds the supply-chain controls for this tree.
//
// These switches are intentionally separate from the pentest runtime
// (agent, intercept, traffic, enrich). Only SelfUpdateEnabled,
// UpstreamVersionCheckEnabled, and BinaryReplacementEnabled are enforced
// by Go callers. The other three flags are declared policy with no Go
// caller: remote scripts, runtime installs, and image pulls are handled
// by install scripts, Compose, the Dockerfile, or skill instructions.
// All flags stay off.
//
// The upstream repository name is recorded only so callers can refuse it.
// This package does not point updates at any other repository.
package defense

import "errors"

const (
	// SelfUpdateEnabled gates download and staging of a replacement binary.
	SelfUpdateEnabled = false

	// UpstreamVersionCheckEnabled gates queries to the upstream release API.
	UpstreamVersionCheckEnabled = false

	// BinaryReplacementEnabled gates swapping or rolling back the executable.
	BinaryReplacementEnabled = false

	// RemoteScriptExecutionEnabled gates piping a downloaded script into a shell.
	RemoteScriptExecutionEnabled = false

	// RuntimeDependencyInstallEnabled gates package installs while the app runs.
	RuntimeDependencyInstallEnabled = false

	// AutomaticImagePullEnabled gates pulling container images that are not
	// already present locally. No remote image is approved for automatic pull.
	AutomaticImagePullEnabled = false

	// UpstreamRepo is the removed upstream. It is not an update source.
	UpstreamRepo = "Autumn-27/artex"

	// UpstreamImage is the removed upstream image name. Compose must not pull it.
	UpstreamImage = "autumn27/artex"
)

var (
	ErrSelfUpdateDisabled          = errors.New("self-update is disabled by defense policy")
	ErrUpstreamVersionCheckDisabled = errors.New("upstream version checks are disabled by defense policy")
	ErrBinaryReplacementDisabled   = errors.New("executable replacement is disabled by defense policy")
	ErrRemoteScriptDisabled        = errors.New("execution of remotely obtained scripts is disabled by defense policy")
	ErrRuntimeInstallDisabled      = errors.New("dependency installation during execution is disabled by defense policy")
	ErrImagePullDisabled           = errors.New("automatic download of unapproved images is disabled by defense policy")
)

// AllowSelfUpdate returns an error while self-update stays disabled.
func AllowSelfUpdate() error {
	if !SelfUpdateEnabled {
		return ErrSelfUpdateDisabled
	}
	return nil
}

// AllowUpstreamVersionCheck returns an error while upstream version queries stay disabled.
func AllowUpstreamVersionCheck() error {
	if !UpstreamVersionCheckEnabled {
		return ErrUpstreamVersionCheckDisabled
	}
	return nil
}

// AllowBinaryReplacement returns an error while executable replacement stays disabled.
func AllowBinaryReplacement() error {
	if !BinaryReplacementEnabled {
		return ErrBinaryReplacementDisabled
	}
	return nil
}
