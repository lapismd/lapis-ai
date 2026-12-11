# Historical bootstrap fixture isolation

LAI-GOV-100 retains exact production bootstrap metadata and source-byte hashes.
The historical positive test now reads the reviewed before/after bytes from an
immutable compressed fixture rather than the current development manifest.
The reviewed source inputs were each checked against their existing hashes.
A future-SDK negative case still rejects a changed manifest and then proves the
original fixture remains admitted. No production validation changes.

Before: the SDK0.2.2 candidate passed77 governance tests and failed1 historical
bootstrap positive test because it read the live package.json. The dependency
policy acceptance independently showed old-policy failure and new-policy pass.
Local validation uses Node24.15.0 and SDK0.2.2; all12 bootstrap cases,78 intake cases and73 remaining governance cases pass.
The first wider run lacked cached Rust crates; after locked Cargo fetch, the
exact Changesets test passed5 cases with the documented native runtime selector.
An exploratory invocation without that selector tried snapshotting a disposable
non-repository; it is retained as an environment failure, not qualification.
Native, platform, model and release qualification remain separate. Original
M0–M5 status and all release authorization remain unchanged.
